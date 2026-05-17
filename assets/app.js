(() => {
  "use strict";

  const data = window.FRONTEND_GUIDE_DATA || { docs: [], stats: {} };
  const docs = data.docs || [];
  const docById = new Map(docs.map((doc) => [doc.id, doc]));

  const storage = {
    read: "frontend-guide:read",
    bookmarks: "frontend-guide:bookmarks",
    last: "frontend-guide:last",
    theme: "frontend-guide:theme",
    level: "frontend-guide:level",
  };

  const els = {
    tabs: [...document.querySelectorAll("[data-course]")],
    chips: [...document.querySelectorAll("[data-type]")],
    search: document.querySelector("#searchInput"),
    docList: document.querySelector("#docList"),
    reader: document.querySelector("#reader"),
    resultCount: document.querySelector("#resultCount"),
    catalogTitle: document.querySelector("#catalogTitle"),
    statRow: document.querySelector("#statRow"),
    continuePanel: document.querySelector("#continuePanel"),
    progressBar: document.querySelector("#progressBar"),
    progressCount: document.querySelector("#progressCount"),
    progressDetail: document.querySelector("#progressDetail"),
    bookmarkFilter: document.querySelector("#bookmarkFilter"),
    readFilter: document.querySelector("#readFilter"),
    themeToggle: document.querySelector("#themeToggle"),
    toast: document.querySelector("#toast"),
    levelGate: document.querySelector("#levelGate"),
    levelOptions: document.querySelector("#levelOptions"),
    levelPills: document.querySelector("#levelPills"),
    openLevelGate: document.querySelector("#openLevelGate"),
    levelNote: document.querySelector("#levelNote"),
    liveEditor: document.querySelector("#liveEditor"),
    editorCode: document.querySelector("#editorCode"),
    editorFrame: document.querySelector("#editorFrame"),
    editorConsole: document.querySelector("#editorConsole"),
    editorMeta: document.querySelector("#editorMeta"),
    editorStatus: document.querySelector("#editorStatus"),
    editorRun: document.querySelector("#editorRun"),
    editorReset: document.querySelector("#editorReset"),
  };

  const state = {
    course: "all",
    type: "all",
    level: "intern",
    query: "",
    selectedId: null,
    onlyBookmarks: false,
    onlyRead: false,
  };

  let readSet = loadSet(storage.read);
  let bookmarkSet = loadSet(storage.bookmarks);
  let toastTimer = 0;
  let codeBlockStore = new Map();
  let codeBlockSequence = 0;
  let editorSeed = "";

  const courseLabels = {
    all: "Barcha materiallar",
    overview: "Overview",
    js: "JavaScript",
    ts: "TypeScript",
    react: "React",
    nextjs: "Next.js",
    vue: "Vue.js",
    "react-native": "React Native",
  };

  const levelLabels = {
    intern: "Intern",
    middle: "Middle",
    advanced: "Advanced",
    all: "All levels",
  };

  const levelNotes = {
    intern: "Intern yo'li: foundation mavzular, syntax, component basics va junior interview savollariga e'tibor beradi.",
    middle: "Middle yo'li: real project patterns, async mental model, hooks, generics va debugging savollarini ko'rsatadi.",
    advanced: "Advanced yo'li: internals, performance, architecture, compiler va senior deep dive materiallarini ajratadi.",
  };

  function boot() {
    if (!docs.length) {
      els.reader.innerHTML = `<div class="empty-state">Kontent topilmadi.</div>`;
      return;
    }

    prepareSearch();
    applyTheme(loadValue(storage.theme) || "light");
    state.level = normalizeLevel(loadValue(storage.level) || "intern");
    renderStats();
    bindEvents();

    const fromHash = parseHash();
    const last = loadValue(storage.last);
    const preferred = fromHash || (last && docById.has(last) ? last : null) || "js/00-index.md";
    selectDoc(docById.has(preferred) ? preferred : docs[0].id, { syncHash: !fromHash });
    renderAll();
    openLevelGate();
  }

  function bindEvents() {
    els.tabs.forEach((button) => {
      button.addEventListener("click", () => {
        state.course = button.dataset.course;
        state.onlyBookmarks = false;
        state.onlyRead = false;
        renderAll();
      });
    });

    els.chips.forEach((button) => {
      button.addEventListener("click", () => {
        state.type = button.dataset.type;
        renderAll();
      });
    });

    els.search.addEventListener(
      "input",
      debounce(() => {
        state.query = els.search.value.trim().toLowerCase();
        renderCatalog();
      }, 120)
    );

    els.bookmarkFilter.addEventListener("click", () => {
      state.onlyBookmarks = !state.onlyBookmarks;
      state.onlyRead = false;
      renderAll();
    });

    els.readFilter.addEventListener("click", () => {
      state.onlyRead = !state.onlyRead;
      state.onlyBookmarks = false;
      renderAll();
    });

    els.themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      saveValue(storage.theme, next);
    });

    els.levelOptions.addEventListener("click", (event) => {
      const button = event.target.closest("[data-level-choice]");
      if (!button) return;
      setLevel(button.dataset.levelChoice, { closeGate: true });
    });

    els.levelPills.addEventListener("click", (event) => {
      const button = event.target.closest("[data-level-inline]");
      if (!button) return;
      setLevel(button.dataset.levelInline);
    });

    els.openLevelGate.addEventListener("click", openLevelGate);

    els.docList.addEventListener("click", (event) => {
      const card = event.target.closest("[data-doc-id]");
      if (!card) return;
      selectDoc(card.dataset.docId);
      renderAll();
    });

    els.continuePanel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-continue-id]");
      if (!button) return;
      selectDoc(button.dataset.continueId);
      renderAll();
    });

    els.reader.addEventListener("click", (event) => {
      const docLink = event.target.closest("[data-doc-link]");
      if (docLink) {
        event.preventDefault();
        const id = docLink.dataset.docLink;
        const anchor = docLink.dataset.anchor;
        if (docById.has(id)) {
          selectDoc(id);
          renderAll();
          if (anchor) {
            requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }));
          }
        }
        return;
      }

      const action = event.target.closest("[data-action]");
      if (action) {
        handleReaderAction(action.dataset.action);
        return;
      }

      const copyButton = event.target.closest("[data-copy-code]");
      if (copyButton) {
        copyCode(copyButton);
        return;
      }

      const editorButton = event.target.closest("[data-open-code-id]");
      if (editorButton) {
        const snippet = codeBlockStore.get(editorButton.dataset.openCodeId);
        if (snippet) {
          openEditorWithSnippet(snippet);
        }
      }
    });

    document.querySelectorAll("[data-editor-close]").forEach((button) => {
      button.addEventListener("click", closeEditor);
    });

    els.editorRun.addEventListener("click", runEditor);
    els.editorReset.addEventListener("click", resetEditor);

    els.editorCode.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        runEditor();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.liveEditor.classList.contains("is-hidden")) {
        closeEditor();
      }
    });

    window.addEventListener("message", (event) => {
      if (event.source !== els.editorFrame.contentWindow) return;
      const data = event.data || {};
      if (data.source !== "frontend-live-editor") return;
      appendEditorLog(data.level || "log", data.args || []);
    });

    window.addEventListener("hashchange", () => {
      const id = parseHash();
      if (id && docById.has(id) && id !== state.selectedId) {
        selectDoc(id, { syncHash: false });
        renderAll();
      }
    });
  }

  function prepareSearch() {
    docs.forEach((doc) => {
      doc.searchText = [
        doc.title,
        doc.path,
        doc.courseLabel,
        doc.typeLabel,
        doc.levelLabel,
        doc.summary,
        ...(doc.headings || []).map((heading) => heading.text),
      ]
        .join(" ")
        .toLowerCase();
    });
  }

  function selectDoc(id, options = {}) {
    state.selectedId = id;
    saveValue(storage.last, id);
    if (options.syncHash !== false) {
      history.replaceState(null, "", `#/${id}`);
    }
  }

  function renderAll() {
    syncControls();
    ensureSelectedDocFitsLevel();
    renderStats();
    renderProgress();
    renderContinue();
    renderCatalog();
    renderReader();
  }

  function syncControls() {
    els.tabs.forEach((button) => button.classList.toggle("is-active", button.dataset.course === state.course));
    els.chips.forEach((button) => button.classList.toggle("is-active", button.dataset.type === state.type));
    els.bookmarkFilter.classList.toggle("is-active", state.onlyBookmarks);
    els.readFilter.classList.toggle("is-active", state.onlyRead);
    document.querySelectorAll("[data-level-choice]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.levelChoice === state.level);
    });
    document.querySelectorAll("[data-level-inline]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.levelInline === state.level);
    });
    els.levelNote.textContent = levelNotes[state.level] || "";
  }

  function renderStats() {
    const scoped = getLevelDocs();
    const stats = scoped.reduce(
      (acc, doc) => {
        acc.totalDocs += 1;
        acc.minutes += doc.minutes || 0;
        if (doc.type === "lesson") acc.lessons += 1;
        if (doc.type === "interview") acc.interviews += 1;
        return acc;
      },
      { totalDocs: 0, lessons: 0, interviews: 0, minutes: 0 }
    );
    const items = [
      ["Daraja", levelLabels[state.level]],
      ["Material", stats.totalDocs || scoped.length],
      ["Darslik", stats.lessons || 0],
      ["Interview", stats.interviews || 0],
      ["O'qish", `${formatNumber(stats.minutes || 0)} min`],
    ];

    els.statRow.innerHTML = items
      .map(
        ([label, value]) => `
          <div class="stat-pill">
            <strong>${escapeHtml(String(value))}</strong>
            <span>${escapeHtml(label)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderProgress() {
    const readableDocs = getLevelDocs().filter((doc) => doc.type !== "index" && doc.type !== "overview");
    const readCount = readableDocs.filter((doc) => readSet.has(doc.id)).length;
    const total = readableDocs.length || 1;
    const percent = Math.round((readCount / total) * 100);

    els.progressBar.style.width = `${percent}%`;
    els.progressCount.textContent = `${percent}%`;
    els.progressDetail.textContent = `${readCount} / ${readableDocs.length}`;
  }

  function renderContinue() {
    const current = docById.get(state.selectedId) || docs[0];
    const scoped = getLevelDocs();
    const nextUnread = scoped.find((doc) => doc.type !== "index" && doc.type !== "overview" && !readSet.has(doc.id));
    const target = current || nextUnread || docs[0];

    els.continuePanel.innerHTML = `
      <div>
        <p class="eyebrow">Davom etish</p>
        <h2>${escapeHtml(target.title)}</h2>
        <p>${escapeHtml(target.summary || target.path)}</p>
      </div>
      <div class="continue-meta">
        ${courseBadge(target)}
        ${levelBadge(target)}
        <span class="badge">${escapeHtml(target.typeLabel)}</span>
        <span class="badge">${target.minutes} min</span>
      </div>
      <button class="primary-button" type="button" data-continue-id="${attr(target.id)}">Ochish</button>
    `;
  }

  function renderCatalog() {
    const filtered = getFilteredDocs();
    els.resultCount.textContent = filtered.length;
    els.catalogTitle.textContent = state.onlyBookmarks
      ? "Bookmark"
        : state.onlyRead
          ? "O'qilgan materiallar"
          : `${courseLabels[state.course] || "Materiallar"} - ${levelLabels[state.level]}`;

    if (!filtered.length) {
      els.docList.innerHTML = `<div class="empty-state">Natija topilmadi.</div>`;
      return;
    }

    els.docList.innerHTML = filtered
      .map((doc) => {
        const active = doc.id === state.selectedId ? " is-active" : "";
        const marked = readSet.has(doc.id) ? "O'qilgan" : `${doc.minutes} min`;
        const saved = bookmarkSet.has(doc.id) ? "Bookmark" : doc.typeLabel;
        return `
          <button class="doc-card${active}" type="button" data-doc-id="${attr(doc.id)}" role="listitem">
            <span class="doc-title">${escapeHtml(doc.title)}</span>
            <span class="doc-meta">
              ${courseBadge(doc)}
              ${levelBadge(doc)}
              <span class="badge">${escapeHtml(saved)}</span>
              <span class="badge">${escapeHtml(marked)}</span>
            </span>
            <span class="doc-path">${escapeHtml(doc.path)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderReader() {
    const doc = docById.get(state.selectedId) || docs[0];
    const headings = (doc.headings || []).filter((heading) => heading.level <= 3).slice(0, 18);
    const isRead = readSet.has(doc.id);
    const isBookmarked = bookmarkSet.has(doc.id);
    codeBlockStore = new Map();
    codeBlockSequence = 0;
    const contentHtml = renderMarkdown(doc.content, doc.path);

    els.reader.innerHTML = `
      <header class="reader-head">
        <div class="reader-topline">
          <div class="continue-meta">
            ${courseBadge(doc)}
            ${levelBadge(doc)}
            <span class="badge">${escapeHtml(doc.typeLabel)}</span>
            <span class="badge">${doc.minutes} min</span>
            <span class="badge">${formatNumber(doc.lines)} qator</span>
          </div>
          <div class="reader-actions">
            <button class="reader-action ${isBookmarked ? "is-active" : ""}" type="button" data-action="bookmark">
              ${icons.bookmark}
              <span>${isBookmarked ? "Saqlangan" : "Saqlash"}</span>
            </button>
            <button class="reader-action ${isRead ? "is-active" : ""}" type="button" data-action="read">
              ${icons.check}
              <span>${isRead ? "O'qilgan" : "Belgilash"}</span>
            </button>
            <button class="reader-action" type="button" data-action="editor">
              ${icons.play}
              <span>Live Editor</span>
            </button>
          </div>
        </div>
        <h2>${escapeHtml(doc.title)}</h2>
        <div class="reader-toolbar">
          <span class="doc-path">${escapeHtml(doc.path)}</span>
        </div>
      </header>
      <div class="reader-grid">
        <div class="content">
          <div class="markdown">${contentHtml}</div>
        </div>
        <aside class="toc" aria-label="Mundarija">
          <h3>Mundarija</h3>
          ${
            headings.length
              ? headings.map((heading) => `<a href="#${attr(heading.slug)}">${escapeHtml(heading.text)}</a>`).join("")
              : `<span class="empty-state">Mundarija yo'q.</span>`
          }
        </aside>
      </div>
    `;
  }

  function getFilteredDocs() {
    const query = state.query;
    return getLevelDocs().filter((doc) => {
      if (state.course !== "all" && doc.course !== state.course) return false;
      if (state.type !== "all" && doc.type !== state.type) return false;
      if (state.onlyBookmarks && !bookmarkSet.has(doc.id)) return false;
      if (state.onlyRead && !readSet.has(doc.id)) return false;
      if (!query) return true;
      return doc.searchText.includes(query) || doc.content.toLowerCase().includes(query);
    });
  }

  function handleReaderAction(action) {
    const id = state.selectedId;
    if (!id) return;

    if (action === "bookmark") {
      toggleSet(bookmarkSet, id);
      saveSet(storage.bookmarks, bookmarkSet);
      showToast(bookmarkSet.has(id) ? "Bookmark saqlandi" : "Bookmark olib tashlandi");
    }

    if (action === "read") {
      toggleSet(readSet, id);
      saveSet(storage.read, readSet);
      showToast(readSet.has(id) ? "O'qilgan deb belgilandi" : "Belgi olib tashlandi");
    }

    if (action === "editor") {
      openEditorFromCurrentDoc();
      return;
    }

    renderAll();
  }

  function courseBadge(doc) {
    if (doc.course === "overview") return `<span class="badge">Overview</span>`;
    return `<span class="badge ${attr(doc.course)}">${escapeHtml(doc.courseLabel)}</span>`;
  }

  function levelBadge(doc) {
    const level = doc.level || "middle";
    return `<span class="badge ${attr(level)}">${escapeHtml(doc.levelLabel || levelLabels[level] || level)}</span>`;
  }

  function getLevelDocs() {
    return docs.filter((doc) => doc.level === "all" || normalizeLevel(doc.level) === state.level);
  }

  function ensureSelectedDocFitsLevel() {
    const selected = docById.get(state.selectedId);
    if (selected && (selected.level === "all" || normalizeLevel(selected.level) === state.level)) return;
    const next =
      getLevelDocs().find((doc) => doc.course === state.course && doc.type === "index") ||
      getLevelDocs().find((doc) => doc.course === state.course) ||
      getLevelDocs().find((doc) => doc.type === "index") ||
      getLevelDocs()[0] ||
      docs[0];
    if (next) selectDoc(next.id);
  }

  function setLevel(level, options = {}) {
    state.level = normalizeLevel(level);
    saveValue(storage.level, state.level);
    ensureSelectedDocFitsLevel();
    renderAll();
    showToast(`${levelLabels[state.level]} darajasi tanlandi`);
    if (options.closeGate) closeLevelGate();
  }

  function normalizeLevel(level) {
    return ["intern", "middle", "advanced"].includes(level) ? level : "intern";
  }

  function openLevelGate() {
    els.levelGate.classList.remove("is-hidden");
    document.body.classList.add("gate-open");
    syncControls();
  }

  function closeLevelGate() {
    els.levelGate.classList.add("is-hidden");
    document.body.classList.remove("gate-open");
  }

  function renderMarkdown(markdown, currentPath, slugCounts = new Map()) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      if (trimmed.startsWith("<!--")) {
        while (i < lines.length && !lines[i].includes("-->")) i += 1;
        i += 1;
        continue;
      }

      const fence = trimmed.match(/^```(\S*)/);
      if (fence) {
        const language = fence[1] || "text";
        const code = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          code.push(lines[i]);
          i += 1;
        }
        i += 1;
        html.push(renderCodeBlock(code.join("\n"), language));
        continue;
      }

      if (isRawDetailsLine(trimmed)) {
        html.push(renderDetailsLine(trimmed));
        i += 1;
        continue;
      }

      const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        const level = heading[1].length;
        const text = stripMarkdown(heading[2]);
        const slug = uniqueSlug(text, slugCounts);
        html.push(`<h${level} id="${attr(slug)}">${renderInline(heading[2], currentPath)}</h${level}>`);
        i += 1;
        continue;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        html.push("<hr />");
        i += 1;
        continue;
      }

      if (isTable(lines, i)) {
        const tableLines = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tableLines.push(lines[i]);
          i += 1;
        }
        html.push(renderTable(tableLines, currentPath));
        continue;
      }

      if (/^>\s?/.test(line)) {
        const quote = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quote.push(lines[i].replace(/^>\s?/, ""));
          i += 1;
        }
        html.push(`<blockquote>${renderMarkdown(quote.join("\n"), currentPath, slugCounts)}</blockquote>`);
        continue;
      }

      if (/^\s*([-*+])\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
        const ordered = /^\s*\d+\.\s+/.test(line);
        const items = [];
        while (
          i < lines.length &&
          (ordered ? /^\s*\d+\.\s+/.test(lines[i]) : /^\s*([-*+])\s+/.test(lines[i]))
        ) {
          const item = lines[i].replace(ordered ? /^\s*\d+\.\s+/ : /^\s*[-*+]\s+/, "");
          items.push(`<li>${renderInline(item, currentPath)}</li>`);
          i += 1;
        }
        html.push(`<${ordered ? "ol" : "ul"}>${items.join("")}</${ordered ? "ol" : "ul"}>`);
        continue;
      }

      const paragraph = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines, i)) {
        paragraph.push(lines[i].trim());
        i += 1;
      }
      html.push(`<p>${renderInline(paragraph.join(" "), currentPath)}</p>`);
    }

    return html.join("\n");
  }

  function isBlockStart(lines, index) {
    const trimmed = lines[index].trim();
    return (
      /^```/.test(trimmed) ||
      /^(#{1,6})\s+/.test(trimmed) ||
      /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed) ||
      /^>\s?/.test(lines[index]) ||
      /^\s*([-*+])\s+/.test(lines[index]) ||
      /^\s*\d+\.\s+/.test(lines[index]) ||
      isRawDetailsLine(trimmed) ||
      isTable(lines, index)
    );
  }

  function renderInline(source, currentPath) {
    const code = [];
    let safe = escapeHtml(source).replace(/`([^`]+)`/g, (_, value) => {
      const token = `@@CODE${code.length}@@`;
      code.push(`<code>${value}</code>`);
      return token;
    });

    safe = safe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => renderLink(label, href, currentPath));
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    safe = safe.replace(/~~([^~]+)~~/g, "<del>$1</del>");

    code.forEach((snippet, index) => {
      safe = safe.replace(`@@CODE${index}@@`, snippet);
    });

    return safe;
  }

  function renderLink(label, href, currentPath) {
    const cleanHref = href.trim();
    const cleanLabel = label.trim();

    if (cleanHref.startsWith("#")) {
      return `<a href="${attr(cleanHref)}">${cleanLabel}</a>`;
    }

    if (/^https?:\/\//i.test(cleanHref)) {
      return `<a href="${attr(cleanHref)}" target="_blank" rel="noreferrer">${cleanLabel}</a>`;
    }

    if (cleanHref.endsWith(".md") || cleanHref.includes(".md#")) {
      const [pathPart, anchorPart] = cleanHref.split("#");
      const resolved = resolvePath(currentPath, pathPart);
      const slug = anchorPart || "";
      if (docById.has(resolved)) {
        return `<a href="#/${attr(resolved)}" data-doc-link="${attr(resolved)}" data-anchor="${attr(slug)}">${cleanLabel}</a>`;
      }
    }

    return `<a href="${attr(cleanHref)}">${cleanLabel}</a>`;
  }

  function renderCodeBlock(code, language) {
    const id = `code-${++codeBlockSequence}`;
    codeBlockStore.set(id, { code, language });
    const cleanLanguage = language || "text";
    return `
      <div class="code-wrap">
        <div class="code-label">
          <span>${escapeHtml(cleanLanguage)}</span>
          <span class="code-actions">
            <button class="copy-button" type="button" data-open-code-id="${attr(id)}">Editor</button>
            <button class="copy-button" type="button" data-copy-code="${attr(id)}">Copy</button>
          </span>
        </div>
        <pre><code>${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  function renderTable(lines, currentPath) {
    const rows = lines
      .filter((line, index) => index !== 1)
      .map((line) => splitTableRow(line).map((cell) => renderInline(cell.trim(), currentPath)));
    const header = rows.shift() || [];
    const body = rows;

    return `
      <div class="table-wrap">
        <table>
          <thead><tr>${header.map((cell) => `<th>${cell}</th>`).join("")}</tr></thead>
          <tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  }

  function isTable(lines, index) {
    const current = lines[index]?.trim() || "";
    const next = lines[index + 1]?.trim() || "";
    return current.startsWith("|") && next.startsWith("|") && /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(next);
  }

  function splitTableRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|");
  }

  function isRawDetailsLine(trimmed) {
    return /^<\/?details>$/.test(trimmed) || /^<summary>.*<\/summary>$/.test(trimmed);
  }

  function renderDetailsLine(trimmed) {
    if (/^<\/?details>$/.test(trimmed)) return trimmed;
    const summary = trimmed.match(/^<summary>(.*)<\/summary>$/)?.[1] || "";
    return `<summary>${summary.replace(/<(?!\/?strong>)/g, "&lt;")}</summary>`;
  }

  function resolvePath(currentPath, href) {
    const parts = currentPath.split("/");
    parts.pop();

    href.split("/").forEach((part) => {
      if (!part || part === ".") return;
      if (part === "..") parts.pop();
      else parts.push(part);
    });

    return parts.join("/");
  }

  async function copyCode(button) {
    const stored = codeBlockStore.get(button.dataset.copyCode || "");
    const text = stored ? stored.code : decodeURIComponent(button.dataset.copyCode || "");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Kod nusxalandi");
    } catch {
      showToast("Kod nusxalanmadi");
    }
  }

  function openEditorFromCurrentDoc() {
    const doc = docById.get(state.selectedId);
    const snippet = getFirstSnippet(doc);
    openEditorWithSnippet(snippet || { code: defaultEditorCode(doc), language: "html" });
  }

  function openEditorWithSnippet(snippet) {
    const doc = docById.get(state.selectedId);
    const language = normalizeLanguage(snippet.language);
    editorSeed = buildEditorSeed(snippet.code, language, doc);
    els.editorCode.value = editorSeed;
    els.editorMeta.textContent = `${doc?.title || "Live Editor"} - ${language.toUpperCase()} sandbox`;
    els.editorConsole.textContent = "";
    els.editorStatus.textContent = "Ready";
    els.liveEditor.classList.remove("is-hidden");
    document.body.classList.add("editor-open");
    requestAnimationFrame(() => els.editorCode.focus());
  }

  function closeEditor() {
    els.liveEditor.classList.add("is-hidden");
    document.body.classList.remove("editor-open");
  }

  function resetEditor() {
    els.editorCode.value = editorSeed || defaultEditorCode(docById.get(state.selectedId));
    els.editorConsole.textContent = "";
    els.editorStatus.textContent = "Reset";
  }

  function runEditor() {
    els.editorConsole.textContent = "";
    els.editorStatus.textContent = "Running";
    els.editorFrame.srcdoc = buildSrcdoc(els.editorCode.value);
    window.setTimeout(() => {
      if (els.editorStatus.textContent === "Running") {
        els.editorStatus.textContent = "Rendered";
      }
    }, 160);
  }

  function appendEditorLog(level, args) {
    const line = `[${level}] ${args.join(" ")}\n`;
    els.editorConsole.textContent += line;
    els.editorConsole.scrollTop = els.editorConsole.scrollHeight;
    if (level === "error") {
      els.editorStatus.textContent = "Error";
    }
  }

  function getFirstSnippet(doc) {
    if (!doc?.content) return null;
    const snippets = [...doc.content.matchAll(/```(\S*)\n([\s\S]*?)```/g)].map((match) => ({
      language: match[1] || "text",
      code: match[2].trimEnd(),
    }));
    return (
      snippets.find((snippet) => ["html", "javascript", "js", "css"].includes(normalizeLanguage(snippet.language))) ||
      snippets[0] ||
      null
    );
  }

  function buildEditorSeed(code, language, doc) {
    if (language === "html") return code;
    if (language === "css") {
      return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
${indent(code, 6)}
    </style>
  </head>
  <body>
    <main class="preview-card">CSS preview</main>
  </body>
</html>`;
    }
    if (language === "javascript" || language === "js") {
      return wrapJavaScript(code);
    }
    return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
  </head>
  <body>
    <h1>${escapeHtml(doc?.title || "Live Editor")}</h1>
    <p>Bu snippet ${language.toUpperCase()} formatida. Browser sandbox HTML/CSS/JavaScript kodini run qiladi.</p>
    <pre>${escapeHtml(code)}</pre>
    <script>
      console.log("HTML yoki JavaScript yozib Run bosing.");
    <\/script>
  </body>
</html>`;
  }

  function wrapJavaScript(code) {
    return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; color: #17211d; }
      button { min-height: 38px; padding: 0 12px; border: 1px solid #cbd5d1; border-radius: 8px; background: #10241d; color: white; }
      pre { padding: 12px; border-radius: 8px; background: #eef4f2; overflow: auto; }
    </style>
  </head>
  <body>
    <main id="app">
      <h1>JavaScript Preview</h1>
      <p>Natijani console panelida ham ko'rasiz.</p>
    </main>
    <script type="module">
${indent(code.replace(/<\/script/gi, "<\\/script"), 6)}
    <\/script>
  </body>
</html>`;
  }

  function buildSrcdoc(source) {
    const html = looksLikeHtml(source) ? source : wrapJavaScript(source);
    return injectConsoleBridge(html);
  }

  function injectConsoleBridge(html) {
    const bridge = `<script>
(() => {
  const format = (value) => {
    try {
      if (typeof value === "string") return value;
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  };
  const send = (level, args) => {
    parent.postMessage({
      source: "frontend-live-editor",
      level,
      args: Array.from(args).map(format)
    }, "*");
  };
  ["log", "info", "warn", "error"].forEach((level) => {
    const original = console[level];
    console[level] = (...args) => {
      send(level, args);
      original.apply(console, args);
    };
  });
  window.addEventListener("error", (event) => {
    send("error", [event.message + " (" + event.lineno + ":" + event.colno + ")"]);
  });
  window.addEventListener("unhandledrejection", (event) => {
    send("error", ["Unhandled rejection", event.reason]);
  });
})();
<\/script>`;

    if (/<head[^>]*>/i.test(html)) return html.replace(/<head([^>]*)>/i, `<head$1>${bridge}`);
    if (/<html[^>]*>/i.test(html)) return html.replace(/<html([^>]*)>/i, `<html$1><head>${bridge}</head>`);
    return `<!doctype html><html><head>${bridge}</head><body>${html}</body></html>`;
  }

  function looksLikeHtml(source) {
    return /<\/?[a-z][\s\S]*>/i.test(source);
  }

  function normalizeLanguage(language) {
    const normalized = String(language || "text").toLowerCase();
    if (normalized === "js" || normalized === "mjs") return "javascript";
    if (normalized === "ts") return "typescript";
    if (normalized === "tsx" || normalized === "jsx") return normalized;
    return normalized;
  }

  function indent(value, spaces) {
    const padding = " ".repeat(spaces);
    return value
      .split("\n")
      .map((line) => `${padding}${line}`)
      .join("\n");
  }

  function defaultEditorCode(doc) {
    return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; color: #17211d; }
      .card { max-width: 520px; padding: 18px; border: 1px solid #d8e3dd; border-radius: 8px; background: #f6f7f4; }
      button { min-height: 38px; padding: 0 12px; border: 0; border-radius: 8px; background: #0f766e; color: white; font-weight: 700; }
    </style>
  </head>
  <body>
    <section class="card">
      <h1>${escapeHtml(doc?.title || "Live Editor")}</h1>
      <p id="result">Run bosilganda JavaScript ishlaydi.</p>
      <button id="run">Click</button>
    </section>
    <script>
      let count = 0;
      document.querySelector("#run").addEventListener("click", () => {
        count += 1;
        document.querySelector("#result").textContent = "Clicked: " + count;
        console.log("clicked", count);
      });
    <\/script>
  </body>
</html>`;
  }

  function parseHash() {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    return docById.has(hash) ? hash : "";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
  }

  function loadSet(key) {
    try {
      return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    localStorage.setItem(key, JSON.stringify([...set]));
  }

  function loadValue(key) {
    return localStorage.getItem(key);
  }

  function saveValue(key, value) {
    localStorage.setItem(key, value);
  }

  function toggleSet(set, value) {
    if (set.has(value)) set.delete(value);
    else set.add(value);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 1800);
  }

  function debounce(fn, wait) {
    let timer = 0;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), wait);
    };
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("uz-UZ").format(value);
  }

  function stripMarkdown(value) {
    return value
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_~]/g, "")
      .trim();
  }

  function slugify(value) {
    return stripMarkdown(value)
      .toLowerCase()
      .replace(/['`]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
  }

  function uniqueSlug(value, slugCounts) {
    const base = slugify(value) || "section";
    const seen = slugCounts.get(base) || 0;
    slugCounts.set(base, seen + 1);
    return seen ? `${base}-${seen + 1}` : base;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function attr(value) {
    return escapeHtml(value);
  }

  const icons = {
    bookmark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.8A2.8 2.8 0 0 1 8.8 2h6.4A2.8 2.8 0 0 1 18 4.8V22l-6-3.8L6 22V4.8Z" /></svg>`,
    check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>`,
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7-11-7Z" /></svg>`,
  };

  boot();
})();
