import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceRoot = path.resolve(process.argv[2] || ".");
const outputFile = path.resolve(process.argv[3] || "assets/content-data.js");

const courseLabels = {
  overview: "Overview",
  js: "JavaScript",
  ts: "TypeScript",
  react: "React",
  nextjs: "Next.js",
  vue: "Vue.js",
  "react-native": "React Native",
};

const courseOrder = ["overview", "js", "ts", "react", "nextjs", "vue", "react-native"];
const levelOrder = { all: 0, intern: 1, middle: 2, advanced: 3 };
const typeOrder = { overview: 0, index: 1, plan: 2, lesson: 3, interview: 4 };

const typeLabels = {
  overview: "Overview",
  index: "Mundarija",
  lesson: "Darslik",
  interview: "Interview",
  plan: "Research Plan",
};

const levelLabels = {
  all: "All levels",
  intern: "Intern",
  middle: "Middle",
  advanced: "Advanced",
};

const files = (await collectMarkdownFiles(sourceRoot)).sort(compareFiles);
const docs = [];

for (const relativePath of files) {
  const filePath = path.join(sourceRoot, relativePath);
  const content = await readFile(filePath, "utf8");
  const course = getCourse(relativePath);
  const type = getType(relativePath);
  const level = getLevel(relativePath, type);
  const headings = getHeadings(content);
  const lines = content.split(/\r?\n/).length;
  const words = (content.match(/[A-Za-z0-9_'\u0400-\u04ff]+/g) || []).length;

  docs.push({
    id: relativePath,
    path: relativePath,
    course,
    courseLabel: courseLabels[course] || course,
    type,
    typeLabel: typeLabels[type] || type,
    level,
    levelLabel: levelLabels[level] || level,
    title: getTitle(content, relativePath),
    summary: getSummary(content),
    headings,
    lines,
    words,
    minutes: Math.max(1, Math.ceil(words / 180)),
    content,
  });
}

const stats = docs.reduce(
  (acc, doc) => {
    acc.totalDocs += 1;
    acc.lines += doc.lines;
    acc.words += doc.words;
    acc.minutes += doc.minutes;
    if (doc.type === "lesson") acc.lessons += 1;
    if (doc.type === "interview") acc.interviews += 1;
    if (doc.type === "plan") acc.plans += 1;
    acc.levels[doc.level] = (acc.levels[doc.level] || 0) + 1;
    acc.courses[doc.course] = (acc.courses[doc.course] || 0) + 1;
    return acc;
  },
  { totalDocs: 0, lessons: 0, interviews: 0, plans: 0, lines: 0, words: 0, minutes: 0, levels: {}, courses: {} }
);

const payload = {
  generatedAt: new Date().toISOString(),
  sourceRoot,
  stats,
  docs,
};

await writeFile(outputFile, `window.FRONTEND_GUIDE_DATA = ${JSON.stringify(payload)};\n`, "utf8");

console.log(`Wrote ${docs.length} documents to ${outputFile}`);

async function collectMarkdownFiles(root, subdir = "") {
  const entries = await readdir(path.join(root, subdir), { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (shouldSkip(entry.name)) continue;
    const relative = subdir ? `${subdir}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      files.push(...(await collectMarkdownFiles(root, relative)));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(relative);
    }
  }

  return files;
}

function shouldSkip(name) {
  return [".git", "node_modules", "assets", "tools", ".next", "dist", "build"].includes(name);
}

function compareFiles(a, b) {
  const aCourse = getCourse(a);
  const bCourse = getCourse(b);
  const courseDiff = orderOf(courseOrder, aCourse) - orderOf(courseOrder, bCourse);
  if (courseDiff) return courseDiff;

  const levelDiff = levelOrder[getLevel(a, getType(a))] - levelOrder[getLevel(b, getType(b))];
  if (levelDiff) return levelDiff;

  const typeDiff = typeOrder[getType(a)] - typeOrder[getType(b)];
  if (typeDiff) return typeDiff;

  return a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });
}

function orderOf(order, value) {
  const index = order.indexOf(value);
  return index === -1 ? order.length : index;
}

function getCourse(relativePath) {
  if (relativePath === "README.md") return "overview";
  return relativePath.split("/")[0];
}

function getType(relativePath) {
  if (relativePath === "README.md") return "overview";
  if (relativePath.endsWith("/00-index.md") || relativePath.endsWith("00-index.md")) return "index";
  if (relativePath.endsWith("/plan.md")) return "plan";
  if (relativePath.includes("/interview/")) return "interview";
  return "lesson";
}

function getLevel(relativePath, type) {
  if (type === "overview" || type === "index" || type === "plan") return "all";

  const parts = relativePath.split("/");
  const course = getCourse(relativePath);
  const file = parts.at(-1).replace(/\.md$/, "");
  const isInterview = relativePath.includes("/interview/");
  const explicitLevel = parts.find((part) => ["intern", "middle", "advanced"].includes(part));
  if (explicitLevel) return explicitLevel;

  if (course === "js") {
    if (isInterview) return levelByNumber(file, 6, 15);
    if (
      [
        "03-hoisting",
        "04-scope",
        "06-objects",
        "08-classes",
        "09-functions",
        "15-modules",
        "18-dom",
        "19-events",
        "22-array-methods",
        "25-string-methods",
      ].includes(file)
    ) {
      return "intern";
    }
    if (
      [
        "02-execution-context",
        "05-closures",
        "08.5-oop",
        "10-this-keyword",
        "11-event-loop",
        "12-promises",
        "13-async-await",
        "14-iterators-generators",
        "17-type-coercion",
        "19.5-browser-apis",
        "20-error-handling",
        "21-modern-js",
        "26-date-intl",
      ].includes(file)
    ) {
      return "middle";
    }
    return "advanced";
  }

  if (course === "ts") {
    if (isInterview) return levelByNumber(file, 7, 15);
    if (["01-ts-intro", "02-primitive-types", "03-arrays-tuples-enums", "04-objects-interfaces", "07-functions"].includes(file)) {
      return "intern";
    }
    if (
      [
        "05-unions-intersections",
        "06-type-narrowing",
        "08-generics",
        "10-classes",
        "15-utility-types",
        "17-modules",
        "18-declaration-files",
        "22-tsconfig",
      ].includes(file)
    ) {
      return "middle";
    }
    return "advanced";
  }

  if (course === "react") {
    if (isInterview) {
      if (["01-react-core"].includes(file)) return "intern";
      if (["03-hooks", "04-patterns", "07-coding-challenges"].includes(file)) return "middle";
      return "advanced";
    }
    if (
      [
        "01-react-intro",
        "07-jsx",
        "08-list-rendering",
        "09-component-basics",
        "10-props",
        "12-state-and-usestate",
        "13-event-handling",
        "14-lifting-and-controlled",
      ].includes(file)
    ) {
      return "intern";
    }
    if (
      [
        "02-rendering",
        "11-composition",
        "15-hooks-fundamentals",
        "16-useeffect",
        "18-useref",
        "19-usecontext",
        "20-usereducer",
        "21-usememo-usecallback",
        "24-custom-hooks",
        "25-legacy-patterns",
        "26-compound-components",
        "27-error-boundaries",
        "28-portals",
        "29-suspense-lazy",
        "35-code-splitting",
      ].includes(file)
    ) {
      return "middle";
    }
    return "advanced";
  }

  return "middle";
}

function levelByNumber(base, internMax, middleMax) {
  const number = Number(base.match(/^(\d+)/)?.[1] || 0);
  if (number && number <= internMax) return "intern";
  if (number && number <= middleMax) return "middle";
  return "advanced";
}

function getTitle(content, relativePath) {
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (title) return title;
  return relativePath.replace(/\.md$/, "").split("/").pop().replaceAll("-", " ");
}

function getSummary(content) {
  const quote = content
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith(">"))
    .map((line) => stripMarkdown(line.replace(/^>\s?/, "")))
    .filter(Boolean)
    .slice(0, 2)
    .join(" ");

  if (quote) return quote.slice(0, 220);

  const paragraph = content
    .split(/\n\s*\n/)
    .map((block) => stripMarkdown(block.trim()))
    .find((block) => block && !block.startsWith("#"));

  return (paragraph || "Frontend learning material").slice(0, 220);
}

function getHeadings(content) {
  const slugCounts = new Map();
  return content
    .split(/\r?\n/)
    .map((line) => line.match(/^(#{1,6})\s+(.+)$/))
    .filter(Boolean)
    .map((match) => {
      const text = stripMarkdown(match[2]);
      return {
        level: match[1].length,
        text,
        slug: uniqueSlug(text, slugCounts),
      };
    });
}

function stripMarkdown(value) {
  return value
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~>#-]/g, "")
    .replace(/\s+/g, " ")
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
