import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] || ".");

const frameworks = [
  {
    dir: "nextjs",
    title: "Next.js",
    tagline: "React asosidagi full-stack web framework: App Router, Server Components, Server Actions, caching va deployment.",
    sources: [
      ["Next.js Docs", "https://nextjs.org/docs"],
      ["App Router", "https://nextjs.org/docs/app"],
      ["Fetching Data", "https://nextjs.org/docs/app/getting-started/fetching-data"],
      ["Server and Client Components", "https://nextjs.org/docs/app/building-your-application/rendering/server-components"],
    ],
    levels: {
      intern: [
        lesson("Next.js Nima va Qachon Ishlatiladi", "Intern", [
          "Next.js React uchun full-stack framework bo'lib, routing, rendering, data fetching, image/font optimizatsiya va deployment konvensiyalarini bitta tizimga yig'adi.",
          "Intern bosqichida maqsad frameworkni React ustiga qo'shilgan magic sifatida emas, file-system routing va server/client chegaralari bor platforma sifatida tushunish.",
          "App Router `app/` papkasidagi `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx` kabi fayl konvensiyalari bilan ishlaydi.",
        ], "tsx", `export default function HomePage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <p>Bu sahifa app/page.tsx orqali ochiladi.</p>
    </main>
  );
}`),
        lesson("Routing, Layouts va Pages", "Intern", [
          "`page.tsx` route'ni public qiladi, `layout.tsx` esa shu segment va uning child route'lari uchun doimiy wrapper bo'ladi.",
          "Dynamic segmentlar `[id]`, catch-all segmentlar `[...slug]`, route group esa `(marketing)` kabi URL'ga ta'sir qilmaydigan papkalar bilan belgilanadi.",
          "Intern uchun eng muhim qoida: UI papka strukturasi bilan URL strukturasi orasidagi bog'lanishni ko'z bilan ko'ra olish.",
        ], "tsx", `// app/users/[id]/page.tsx
export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>User: {id}</h1>;
}`),
        lesson("Link, Image, Font va Metadata", "Intern", [
          "`next/link` client-side navigation va prefetch optimizatsiyasini beradi; oddiy ichki linklar uchun `a` emas, `Link` ishlatish odatiy yo'l.",
          "`next/image` width/height, responsive sizing va format optimizatsiyasi orqali CLS va LCP muammolarini kamaytiradi.",
          "`metadata` export'i route segmentlari bo'yicha title, description, open graph va robots sozlamalarini deklarativ qiladi.",
        ], "tsx", `import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Products",
  description: "Product catalog",
};

export default function ProductsPage() {
  return (
    <section>
      <Link href="/products/1">Open product</Link>
      <Image src="/hero.jpg" alt="Product" width={1200} height={640} priority />
    </section>
  );
}`),
        lesson("Server va Client Component Asoslari", "Intern", [
          "App Router'da componentlar default Server Component hisoblanadi; ular browserga JavaScript yubormasdan serverda render bo'ladi.",
          "`useState`, `useEffect`, browser API yoki event handler kerak bo'lsa fayl boshiga `'use client'` yoziladi.",
          "Client Componentni imkon qadar pastga tushirish kerak: katta page serverda, kichik interaktiv qism clientda qoladi.",
        ], "tsx", `// app/ui/counter.tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`),
      ],
      middle: [
        lesson("Data Fetching va Streaming", "Middle", [
          "Server Component ichida `async` function qilib `await fetch(...)` yoki DB query ishlatish mumkin; secretlar client bundle'ga chiqmaydi.",
          "Sekin data route'ni bloklasa, `loading.tsx` yoki `Suspense` boundary bilan streaming qilinadi.",
          "Parallel fetching `Promise.all` bilan waterfall'ni kamaytiradi; lekin auth va access check har query yaqinida qolishi kerak.",
        ], "tsx", `import { Suspense } from "react";

async function Orders() {
  const data = await fetch("https://api.example.com/orders");
  const orders = await data.json();
  return <pre>{JSON.stringify(orders, null, 2)}</pre>;
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading orders...</p>}>
      <Orders />
    </Suspense>
  );
}`),
        lesson("Forms, Server Actions va Route Handlers", "Middle", [
          "Server Action form mutation uchun qulay: form submit, DB write, `revalidatePath` yoki `revalidateTag` bir joyda turadi.",
          "Route Handler (`route.ts`) public API, webhook, file upload, streaming yoki tashqi clientlar uchun to'g'ri tanlov.",
          "Form action progressive enhancement beradi, lekin validation har doim server tomonda qayta tekshiriladi.",
        ], "tsx", `// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  if (!title) return { error: "Title required" };
  await db.task.create({ data: { title } });
  revalidatePath("/tasks");
}`),
        lesson("Caching, Revalidation va Rendering Strategiyasi", "Middle", [
          "Next.js rendering qarorlari data tabiati bilan belgilanadi: static content, stale bo'lishi mumkin content, yoki har requestda fresh content.",
          "`use cache`, `cacheLife`, `cacheTag`, `revalidatePath`, `revalidateTag` kabi APIlar cache qoidalarini kodga yaqin tutadi.",
          "Qoidani yodlang: cache performance vositasi, authorization o'rnini bosmaydi.",
        ], "tsx", `import { cacheLife, cacheTag } from "next/cache";

export async function ProductList() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const products = await getProducts();
  return products.map((product) => <article key={product.id}>{product.name}</article>);
}`),
        lesson("Auth, Security va Environment", "Middle", [
          "Auth faqat middleware/proxy'da qolmasligi kerak; Server Component, Server Action yoki Route Handler ichida ham access tekshiriladi.",
          "Environment variable server-only bo'lishi kerak bo'lsa `NEXT_PUBLIC_` prefix ishlatilmaydi.",
          "DB/SDK clientlarni module scope'da yaratish build paytida env muammolariga olib kelishi mumkin; lazy getter ishlatish xavfsizroq.",
        ], "ts", `let cachedDb: Database | null = null;

export function getDb() {
  if (!cachedDb) {
    cachedDb = createDatabaseClient(process.env.DATABASE_URL!);
  }
  return cachedDb;
}`),
      ],
      advanced: [
        lesson("RSC Internals, Flight Payload va Boundaries", "Advanced", [
          "React Server Components UI daraxtining serverda render qilingan qismini RSC payload orqali clientga uzatadi.",
          "Client boundary JavaScript bundle hajmini belgilaydi: bitta yuqori `'use client'` butun subtree'ni clientga tortishi mumkin.",
          "Advanced mental model: server daraxt data va markupga yaqin, client daraxt interaction va browser state'ga yaqin.",
        ], "tsx", `// Server Component
import LikeButton from "./LikeButton";

export default async function PostPage() {
  const post = await getPost();
  return <LikeButton likes={post.likes} />;
}`),
        lesson("Performance, Bundle Analysis va Turbopack", "Advanced", [
          "Performance faqat Lighthouse ball emas: RSC boundary, image/font policy, prefetch, streaming, cache va client bundle birga ko'riladi.",
          "Bundle analysis import zanjirini ko'rsatadi: og'ir dependency qaysi route va qaysi boundary orqali kelayotganini toping.",
          "Turbopack dev/build pipeline'ni tezlashtiradi, lekin arxitektura xatosini yashirmaydi: keraksiz client component baribir bundle bo'ladi.",
        ], "bash", `next experimental-analyze --serve
npm run build`),
        lesson("Deployment, Observability va Vercel", "Advanced", [
          "Production Next.js app uchun build output, serverless/runtime chegaralari, logs, tracing va cache invalidation monitoring birga rejalashtiriladi.",
          "Vercel Next.js uchun image optimization, functions, edge/network, analytics va preview deploy flow'ni zero-configga yaqin qiladi.",
          "Release checklist: env parity, migration, cache tags, auth regression, error boundary, 404/500, observability dashboard.",
        ], "txt", `Deployment checklist:
- env vars synced
- build passes
- db migrations applied
- auth checked in server paths
- slow routes have loading states
- logs and alerts configured`),
        lesson("Architecture Patterns va Testing", "Advanced", [
          "Katta Next.js app route-centric bo'ladi: route segment UI, server actions, data access va domain logic chegaralari aniq bo'lishi kerak.",
          "Testing piramidasi: pure function/unit, component interaction, route handler/action integration, critical e2e flow.",
          "Anti-pattern: barcha data fetchingni global client store'ga tashlash. Server-first data model Next.js kuchidan foydalanadi.",
        ], "txt", `Feature boundary:
app/dashboard/page.tsx
features/dashboard/components/
features/dashboard/actions.ts
features/dashboard/data.ts
features/dashboard/schema.ts`),
      ],
    },
  },
  {
    dir: "vue",
    title: "Vue.js",
    tagline: "Progressive UI framework: SFC, Composition API, reactivity, router, Pinia, SSR va performance.",
    sources: [
      ["Vue Guide", "https://vuejs.org/guide/introduction.html"],
      ["Reactivity Fundamentals", "https://vuejs.org/guide/essentials/reactivity-fundamentals.html"],
      ["Components Basics", "https://vuejs.org/guide/essentials/component-basics"],
      ["Routing", "https://vuejs.org/guide/scaling-up/routing"],
    ],
    levels: {
      intern: [
        lesson("Vue.js Nima va SFC Tuzilishi", "Intern", [
          "Vue progressive framework: oddiy interactive widgetdan tortib full SPA/SSR appgacha ishlatiladi.",
          "Single-File Component (`.vue`) template, script va style'ni bitta component chegarasida saqlaydi.",
          "Intern bosqichida Options API va Composition API farqini bilish kerak, lekin yangi full app uchun Composition API + `<script setup>` odatiy tanlov.",
        ], "vue", `<script setup>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>`),
        lesson("Template Syntax, Directives va Events", "Intern", [
          "Vue template HTML'ga o'xshaydi, lekin `v-bind`, `v-on`, `v-if`, `v-for`, `v-model` kabi directive'lar bilan reactive UI yoziladi.",
          "`:` shorthand bind uchun, `@` shorthand event uchun ishlatiladi.",
          "Template ichida murakkab biznes logic emas, o'qilishi oson expression va computed qiymatlar ishlatiladi.",
        ], "vue", `<script setup>
const user = { name: "Ali", active: true };
function save() {
  console.log("saved");
}
</script>

<template>
  <button :disabled="!user.active" @click="save">
    Save {{ user.name }}
  </button>
</template>`),
        lesson("Reactivity: ref, reactive va computed", "Intern", [
          "`ref()` primitive yoki object qiymatni `.value` orqali reactive qiladi; template ichida `.value` yozilmaydi.",
          "`reactive()` objectni Proxy orqali reactive qiladi, lekin destructuring qilganda tracking yo'qolishi mumkin.",
          "`computed()` derived state uchun, method esa user action yoki qayta hisoblash arzon bo'lganda ishlatiladi.",
        ], "vue", `<script setup>
import { computed, ref } from "vue";

const price = ref(120);
const quantity = ref(2);
const total = computed(() => price.value * quantity.value);
</script>

<template>
  <p>Total: {{ total }}</p>
</template>`),
        lesson("Components, Props va Emits", "Intern", [
          "Component UI'ni reusable bo'laklarga ajratadi; parent props beradi, child event emit qiladi.",
          "`defineProps` va `defineEmits` `<script setup>` ichida compile-time macro sifatida ishlaydi.",
          "Propsni child ichida mutate qilish o'rniga event emit qilib parent state yangilanadi.",
        ], "vue", `<script setup lang="ts">
defineProps<{ title: string; done: boolean }>();
const emit = defineEmits<{ toggle: [] }>();
</script>

<template>
  <button @click="emit('toggle')">
    {{ done ? "Done" : "Todo" }} - {{ title }}
  </button>
</template>`),
      ],
      middle: [
        lesson("Composition API va Composables", "Middle", [
          "Composable - `useSomething()` ko'rinishidagi function bo'lib, reactive state va lifecycle logicni qayta ishlatishga yordam beradi.",
          "Composition API katta component ichidagi feature logicni mavzu bo'yicha ajratadi: form, network, keyboard, storage.",
          "Composable pure bo'lishi shart emas, lekin side effectlari aniq va cleanup bilan boshqarilgan bo'lishi kerak.",
        ], "ts", `import { onMounted, onUnmounted, ref } from "vue";

export function useWindowWidth() {
  const width = ref(window.innerWidth);
  const update = () => (width.value = window.innerWidth);

  onMounted(() => window.addEventListener("resize", update));
  onUnmounted(() => window.removeEventListener("resize", update));

  return { width };
}`),
        lesson("Vue Router, Layouts va Guards", "Middle", [
          "SPA routing browser History API bilan URL va component view'ni sinxron qiladi; Vue uchun rasmiy yechim Vue Router.",
          "Route guard auth, role, unsaved changes yoki data precondition uchun ishlatiladi.",
          "Layout pattern odatda route meta, nested routes yoki wrapper componentlar orqali quriladi.",
        ], "ts", `router.beforeEach((to) => {
  if (to.meta.requiresAuth && !authStore.user) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
});`),
        lesson("Pinia State Management", "Middle", [
          "Pinia Vue ecosystemida rasmiy state management yo'li sifatida ishlatiladi; store domain state uchun, local component state esa componentda qoladi.",
          "Store action async bo'lishi mumkin, getter derived state beradi, state serializable bo'lishi debuggingni osonlashtiradi.",
          "Anti-pattern: har bir input qiymatini global store'ga chiqarish. Global store shared domain state uchun.",
        ], "ts", `import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({ items: [] as CartItem[] }),
  getters: {
    total: (state) => state.items.reduce((sum, item) => sum + item.price, 0),
  },
  actions: {
    add(item: CartItem) {
      this.items.push(item);
    },
  },
});`),
        lesson("Forms, Watchers va Lifecycle", "Middle", [
          "`v-model` form state bilan inputni ikki tomonlama bog'laydi; validation esa schema yoki composable bilan ajratiladi.",
          "`watch` aniq source o'zgarganda side effect uchun, `watchEffect` esa dependencylarni avtomatik track qilish uchun.",
          "Lifecycle hooklar DOM, subscription, timer va external integrationlarni to'g'ri ulash/uzish uchun kerak.",
        ], "vue", `<script setup>
import { ref, watch } from "vue";

const search = ref("");
watch(search, async (value, _, onCleanup) => {
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  await fetch("/api/search?q=" + value, { signal: controller.signal });
});
</script>`),
      ],
      advanced: [
        lesson("Reactivity in Depth va Rendering Mechanism", "Advanced", [
          "Vue reactivity dependency tracking va triggering modeliga tayanadi: read track qiladi, write effectlarni qayta ishga tushiradi.",
          "Proxy identity, ref unwrapping, shallow APIs va `toRaw` kabi escape hatchlar katta state graphlarda muhim bo'ladi.",
          "Render performance component boundary, computed cache, stable props va list key strategiyasi bilan boshqariladi.",
        ], "ts", `import { reactive, toRaw, watchEffect } from "vue";

const state = reactive({ count: 0 });

watchEffect(() => {
  console.log("tracked:", state.count);
});

console.log(toRaw(state));`),
        lesson("Performance, Code Splitting va Async Components", "Advanced", [
          "Performance Vue appda initial bundle, route split, component split, list rendering va reactive update scope bilan o'lchanadi.",
          "`defineAsyncComponent` yoki router-level lazy import katta featurelarni kerak bo'lganda yuklaydi.",
          "`v-memo`, stable props va virtual list katta UI'larda re-render narxini pasaytiradi.",
        ], "ts", `import { defineAsyncComponent } from "vue";

export const ReportsPanel = defineAsyncComponent(() =>
  import("./ReportsPanel.vue")
);`),
        lesson("TypeScript bilan Vue SFC", "Advanced", [
          "`defineProps`, `defineEmits`, generic composables va typed InjectionKey katta Vue codebase'ni xavfsiz qiladi.",
          "Template type inference ko'p xatoni build paytida ushlaydi, lekin overly clever types template o'qilishini buzmasligi kerak.",
          "Domain types componentdan tashqarida, UI props esa component chegarasida aniqlangani yaxshi.",
        ], "vue", `<script setup lang="ts">
type User = { id: string; name: string };

defineProps<{
  users: User[];
  selectedId?: string;
}>();

const emit = defineEmits<{
  select: [id: string];
}>();
</script>`),
        lesson("SSR, Nuxt va Architecture", "Advanced", [
          "Vue SSR serverda HTML yaratadi, client esa hydration orqali interaktivlikni ulaydi; mismatchlardan ehtiyot bo'lish kerak.",
          "Nuxt routing, data fetching, layouts, server routes va deployment konvensiyalarini Vue atrofida framework darajasiga olib chiqadi.",
          "Architecture: feature modules, composables, stores, API clients va design system qatlamlari mustaqil testlanadigan bo'lishi kerak.",
        ], "txt", `src/
  app/
  features/
  shared/
  entities/
  pages/
  widgets/`),
      ],
    },
  },
  {
    dir: "react-native",
    title: "React Native",
    tagline: "React bilan iOS va Android uchun native mobile app qurish: core components, navigation, performance va release.",
    sources: [
      ["React Native Docs", "https://reactnative.dev/docs/getting-started"],
      ["Core Components and APIs", "https://reactnative.dev/docs/components-and-apis"],
      ["Navigation", "https://reactnative.dev/docs/navigation"],
      ["Performance", "https://reactnative.dev/docs/performance"],
    ],
    levels: {
      intern: [
        lesson("React Native Nima va Environment", "Intern", [
          "React Native React mental modelini iOS va Android native viewlariga bog'laydi; bu WebView emas.",
          "Expo tez boshlash va managed workflow uchun qulay, React Native CLI esa native konfiguratsiya nazorati ko'proq kerak bo'lganda ishlatiladi.",
          "Intern uchun asos: emulator/simulator, dev menu, Metro bundler, platform farqlarini tushunish.",
        ], "tsx", `import { Text, View } from "react-native";

export default function App() {
  return (
    <View>
      <Text>Salom mobile</Text>
    </View>
  );
}`),
        lesson("Core Components va Styling", "Intern", [
          "`View`, `Text`, `Image`, `TextInput`, `Pressable`, `ScrollView`, `FlatList` React Native UI'ning asosiy qurilish bloklari.",
          "CSS emas, JavaScript object style ishlatiladi; layout odatda Flexbox asosida quriladi.",
          "Text har doim `Text` ichida bo'lishi kerak, webdagi `div/span` mental modelini to'g'ridan-to'g'ri olib kelmang.",
        ], "tsx", `import { StyleSheet, Text, View } from "react-native";

export function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order #42</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 8, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "700" },
});`),
        lesson("State, Events va Inputs", "Intern", [
          "React state va props RN'da ham bir xil, lekin input, keyboard va touch interaction mobile cheklovlari bilan keladi.",
          "`Pressable` touch state'larni boshqarish uchun mos, `TextInput` controlled yoki uncontrolled bo'lishi mumkin.",
          "Keyboard overlay, focus, safe area va platform gestures UI sifatiga katta ta'sir qiladi.",
        ], "tsx", `import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export function LoginForm() {
  const [email, setEmail] = useState("");
  return (
    <View>
      <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Pressable onPress={() => console.log(email)}>
        <Text>Continue</Text>
      </Pressable>
    </View>
  );
}`),
        lesson("Platform Differences va Safe Area", "Intern", [
          "iOS va Android typography, status bar, back button, permissions, navigation va gesture xatti-harakatlarida farq qiladi.",
          "`Platform.select` kichik farqlar uchun, alohida `.ios.tsx` / `.android.tsx` fayllar esa katta farqlar uchun ishlatiladi.",
          "Safe area, notch va status bar hisobga olinmasa premium mobile UI tez buziladi.",
        ], "tsx", `import { Platform } from "react-native";

const shadow = Platform.select({
  ios: { shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12 },
  android: { elevation: 4 },
});`),
      ],
      middle: [
        lesson("Navigation: Stack, Tabs va Params", "Middle", [
          "Mobile app odatda bir nechta screenlardan iborat; React Navigation stack, tabs va drawer patternlarini beradi.",
          "Native stack navigator iOS/Android native navigation APIlariga yaqin ishlaydi va transition performance yaxshi bo'ladi.",
          "Params serializable bo'lishi, deep link va state restorationga mos bo'lishi kerak.",
        ], "tsx", `import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native";

export function HomeScreen() {
  const navigation = useNavigation();
  return (
    <Button
      title="Open profile"
      onPress={() => navigation.navigate("Profile", { id: "42" })}
    />
  );
}`),
        lesson("Lists, Networking va Storage", "Middle", [
          "`FlatList` katta ro'yxatlar uchun, `ScrollView` esa kichik static content uchun.",
          "Network state loading/error/empty/success bo'limlariga ajratiladi; retry va offline holatlar mobile uchun muhim.",
          "Persistent storage uchun AsyncStorage yoki secure storage turini data sezgirligiga qarab tanlang.",
        ], "tsx", `import { FlatList, Text } from "react-native";

export function UsersList({ users }: { users: User[] }) {
  return (
    <FlatList
      data={users}
      keyExtractor={(user) => user.id}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />
  );
}`),
        lesson("Forms, Permissions va Device APIs", "Middle", [
          "Camera, location, contacts, notifications kabi device APIlar permission, platform policy va fallback UI bilan birga rejalashtiriladi.",
          "Form validation mobile keyboard turi, input accessory, focus order va submit affordance bilan bog'liq.",
          "Permission denied holati xato emas, normal user path sifatida ko'riladi.",
        ], "txt", `Permission UX:
1. Explain why the app needs access.
2. Ask permission at the moment of need.
3. Handle denied and blocked states.
4. Provide a settings recovery path.`),
        lesson("Debugging va Release Builds", "Middle", [
          "Dev mode performance productionga o'xshamaydi; release buildda test qilish shart.",
          "Metro cache, native build cache, simulator state, device logs va network inspector debugging workflowga kiradi.",
          "Crash reproduksiya uchun device, OS version, app build, steps, logs va breadcrumbs yozib olinadi.",
        ], "bash", `# Android release smoke test
cd android
./gradlew assembleRelease`),
      ],
      advanced: [
        lesson("Performance: JS Thread va UI Thread", "Advanced", [
          "RN performance 60 FPS maqsadiga boradi: har frame taxminan 16.67ms ichida tayyor bo'lishi kerak.",
          "JS thread business logic va React render ishini qiladi; UI thread native drawing va gesture/scroll kabi ishlarni bajaradi.",
          "Og'ir render, `console.log`, yomon FlatList config va JS-driven animation frame dropga olib keladi.",
        ], "tsx", `// FlatList performance checklist
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={renderItem}
  getItemLayout={(_, index) => ({ length: 72, offset: 72 * index, index })}
  removeClippedSubviews
/>`),
        lesson("Native Modules va New Architecture", "Advanced", [
          "Native module kerak bo'lganda JS va platform API orasida typed bridge/JSI qatlam yaratiladi.",
          "New Architecture Fabric renderer, TurboModules va Codegen orqali native integratsiyani tezroq va type-safe qilishga qaratilgan.",
          "Advanced qoida: native code qo'shishdan oldin community library, Expo module yoki platform API wrapper bor-yo'qligini tekshiring.",
        ], "txt", `Native integration decision:
- Can Expo/community library solve it?
- Is performance/native API access required?
- Can the module be isolated and tested?
- Does it need iOS and Android parity?`),
        lesson("Offline Sync, Push Notifications va Deep Links", "Advanced", [
          "Mobile app har doim online deb hisoblanmaydi; queue, retry, conflict resolution va local cache strategy kerak.",
          "Push notification app lifecycle bilan kesishadi: foreground, background, killed state alohida testlanadi.",
          "Deep link auth, navigation state va deferred action bilan bog'lanadi.",
        ], "txt", `Offline mutation model:
local write -> queue -> optimistic UI -> sync worker -> server ack -> reconcile`),
        lesson("Production Architecture va CI", "Advanced", [
          "Production RN app feature modules, navigation boundary, API layer, design system va release automationga ega bo'lishi kerak.",
          "CI pipeline lint/test/typecheck, iOS/Android build, signing, artifact upload va store distributionni boshqaradi.",
          "Release health crash-free users, startup time, JS bundle size, screen transition FPS va API error rate bilan kuzatiladi.",
        ], "txt", `Mobile release checklist:
- version and build number bumped
- env points to production
- release build smoke tested
- crash reporting enabled
- deep links verified
- store metadata ready`),
      ],
    },
  },
];

for (const framework of frameworks) {
  await writeFramework(framework);
}

console.log(`Created docs for ${frameworks.map((item) => item.title).join(", ")}`);

async function writeFramework(framework) {
  const base = path.join(root, framework.dir);
  await mkdir(path.join(base, "intern"), { recursive: true });
  await mkdir(path.join(base, "middle"), { recursive: true });
  await mkdir(path.join(base, "advanced"), { recursive: true });
  await mkdir(path.join(base, "interview"), { recursive: true });

  const links = [];
  for (const level of ["intern", "middle", "advanced"]) {
    const lessons = framework.levels[level];
    for (const [index, item] of lessons.entries()) {
      const fileName = `${String(index + 1).padStart(2, "0")}-${slug(item.title)}.md`;
      const relative = `${level}/${fileName}`;
      links.push({ level, title: item.title, relative });
      await writeFile(path.join(base, relative), renderLesson(framework, level, item), "utf8");
    }
  }

  await writeFile(path.join(base, "00-index.md"), renderIndex(framework, links), "utf8");
  await writeFile(path.join(base, "plan.md"), renderPlan(framework, links), "utf8");
  await writeFile(path.join(base, "interview", "00-index.md"), renderInterviewIndex(framework), "utf8");

  for (const level of ["intern", "middle", "advanced"]) {
    await writeFile(path.join(base, "interview", `${level}.md`), renderInterview(framework, level), "utf8");
  }
}

function lesson(title, level, points, language, code) {
  return { title, level, points, language, code };
}

function renderIndex(framework, links) {
  const byLevel = groupBy(links, "level");
  return `# ${framework.title} To'liq Kurs

> ${framework.tagline}
> Kurs materiallari Intern, Middle va Advanced darajalariga ajratilgan.

---

## Qanday foydalaniladi

1. Avval o'z darajangizni tanlang.
2. Har bir darsda mental model, kod namunasi, xatolar va mashqlarni bajaring.
3. Har level oxirida interview bo'limidagi savollar bilan bilimni tekshiring.

## Mundarija

### Intern
${renderLinks(byLevel.intern)}

### Middle
${renderLinks(byLevel.middle)}

### Advanced
${renderLinks(byLevel.advanced)}

### Interview
- [Interview mundarija](interview/00-index.md)
- [Intern savollari](interview/intern.md)
- [Middle savollari](interview/middle.md)
- [Advanced savollari](interview/advanced.md)

### Reja
- [Mustaqil o'rganish rejasi](plan.md)

## Rasmiy manbalar
${renderSources(framework.sources)}
`;
}

function renderPlan(framework, links) {
  const byLevel = groupBy(links, "level");
  return `# ${framework.title} Mustaqil O'rganish Rejasi

> Ushbu reja ${framework.title} bo'yicha darajama-daraja o'sish uchun mo'ljallangan.

## Intern sprint

Maqsad: frameworkning asosiy mental modeli, file/component structure va oddiy UI flowlarni tushunish.

${renderChecklist(byLevel.intern)}

## Middle sprint

Maqsad: real projectdagi data, routing, state, forms, debugging va security/performance masalalarini yechish.

${renderChecklist(byLevel.middle)}

## Advanced sprint

Maqsad: internals, architecture, production readiness, performance va senior interview savollariga tayyor bo'lish.

${renderChecklist(byLevel.advanced)}

## Haftalik ritm

| Kun | Ish |
|---|---|
| 1 | Nazariyani o'qish, terminlarni yozib chiqish |
| 2 | Kod namunalarini o'zingiz qayta yozish |
| 3 | Mini feature qilish |
| 4 | Common mistakes bo'yicha refactor |
| 5 | Interview savollariga javob yozish |
| 6 | Kichik loyiha yoki bug fix |
| 7 | Review, konspekt, keyingi hafta rejasi |

## Natija mezoni

- Har bir darsdan kamida 1 ta amaliy snippet yozilgan.
- Har leveldan keyin 10+ interview savoliga og'zaki javob berilgan.
- Mini projectda loading, empty, error va success state bor.

## Rasmiy manbalar
${renderSources(framework.sources)}
`;
}

function renderLesson(framework, level, item) {
  return `# ${item.title}

> ${framework.title} - ${capitalize(level)} daraja darsi.

---

## Maqsad

${item.points.map((point) => `- ${point}`).join("\n")}

## Mental model

${mentalModel(framework.dir, level)}

## Kod namunasi

\`\`\`${item.language}
${item.code}
\`\`\`

## Amaliy qoidalar

${practiceRules(framework.dir, level).map((rule) => `- ${rule}`).join("\n")}

## Common mistakes

${commonMistakes(framework.dir, level).map((rule) => `- ${rule}`).join("\n")}

## Mashqlar

1. Kod namunasini noldan qayta yozing.
2. Bitta edge case qo'shing: loading, empty, error yoki permission denied.
3. Darsdagi mental modelni 5 ta bullet bilan o'zingizga tushuntiring.
4. Shu mavzu bo'yicha 3 ta interview savol tuzing va javob yozing.

## Checklist

- [ ] Asosiy terminlarni tushundim
- [ ] Kod namunasini ishga tushirdim yoki qayta yozdim
- [ ] Common mistakes bo'limidagi xatolarni taniy olaman
- [ ] Real projectda qayerda ishlatishni ayta olaman

## Rasmiy manbalar
${renderSources(framework.sources)}
`;
}

function renderInterviewIndex(framework) {
  return `# ${framework.title} Interview Savollari

> Savollar daraja bo'yicha ajratilgan: Intern, Middle, Advanced.

## Mundarija

- [Intern savollari](intern.md)
- [Middle savollari](middle.md)
- [Advanced savollari](advanced.md)

## Qanday javob berish kerak

1. Avval qisqa javob bering.
2. Keyin mental modelni tushuntiring.
3. Kod yoki project misoli bilan isbotlang.
4. Edge case va trade-offni ayting.
`;
}

function renderInterview(framework, level) {
  const questions = interviewQuestions(framework.dir, level);
  return `# ${framework.title} Interview - ${capitalize(level)}

> ${capitalize(level)} daraja uchun nazariy, amaliy va debugging savollar.

---

${questions
  .map(
    (question, index) => `### Savol ${index + 1}: ${question.q}

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

${question.short}

### To'liq tushuntirish

${question.long}

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>`
  )
  .join("\n\n---\n\n")}

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
`;
}

function renderLinks(items = []) {
  return items.map((item) => `- [${item.title}](${item.relative})`).join("\n");
}

function renderChecklist(items = []) {
  return items.map((item) => `- [ ] [${item.title}](${item.relative})`).join("\n");
}

function renderSources(sources) {
  return sources.map(([label, url]) => `- [${label}](${url})`).join("\n");
}

function groupBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] ||= [];
    acc[item[key]].push(item);
    return acc;
  }, {});
}

function slug(value) {
  return value
    .toLowerCase()
    .replace(/\.js/g, "js")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function capitalize(value) {
  return value[0].toUpperCase() + value.slice(1);
}

function mentalModel(framework, level) {
  const table = {
    nextjs: {
      intern: "Next.js app - route segmentlar daraxti. Har segment UI, metadata va loading/error state egasi bo'lishi mumkin.",
      middle: "Data imkon qadar serverga yaqin turadi, interaktivlik esa kichik client boundarylarda qoladi.",
      advanced: "Architecture RSC boundary, cache boundary va deployment runtime boundarylarini ongli boshqarishdan iborat.",
    },
    vue: {
      intern: "Vue component reactive state o'qiydi, state o'zgarsa template avtomatik yangilanadi.",
      middle: "Composable va storelar stateful logicni componentdan ajratadi, router esa URLni UI state bilan bog'laydi.",
      advanced: "Vue performance dependency tracking, render effect va component boundarylarni tushunishga tayanadi.",
    },
    "react-native": {
      intern: "React Native componentlar native viewlarga xaritalanadi; UI web DOM emas, iOS/Android viewlardan iborat.",
      middle: "Mobile UX navigation, network, permissions, storage va device lifecycle bilan birga o'ylanadi.",
      advanced: "Performance JS thread, UI thread, native module boundary va release pipeline orqali boshqariladi.",
    },
  };
  return table[framework][level];
}

function practiceRules(framework, level) {
  const shared = {
    intern: ["Small examples yozing, lekin naming va folder tartibini productionga yaqin tuting.", "Har darsdan keyin kamida bitta mini UI state qo'shing."],
    middle: ["Feature flowlarni loading, error, empty, success holatlari bilan yoping.", "Data, UI va side effect chegaralarini alohida saqlang."],
    advanced: ["Performance qarorini o'lchovsiz qabul qilmang.", "Architecture qarori dependency direction va testability bilan tekshirilsin."],
  };
  const specific = {
    nextjs: ["Server-only secretlarni clientga chiqarmang.", "Client Component boundaryni pastga tushiring."],
    vue: ["Reactive objectni destructuring qilganda ehtiyot bo'ling.", "Composable nomini `use...` bilan boshlang."],
    "react-native": ["Release buildda sinamasdan performance xulosa qilmang.", "Platform farqlarini UX requirement sifatida yozing."],
  };
  return [...shared[level], ...specific[framework]];
}

function commonMistakes(framework, level) {
  const specific = {
    nextjs: {
      intern: ["Har componentga `'use client'` qo'yish.", "`page.tsx` va `layout.tsx` vazifasini aralashtirish."],
      middle: ["Mutationdan keyin cache invalidationni unutish.", "Authni faqat proxy/middlewarega ishonib qo'yish."],
      advanced: ["Bundle muammosini faqat minify bilan hal qilishga urinish.", "RSC boundaryni project boshida rejalashtirmaslik."],
    },
    vue: {
      intern: ["Propsni child component ichida mutate qilish.", "`ref` qiymatini scriptda `.value` yozmasdan ishlatish."],
      middle: ["Hamma state'ni Pinia storega chiqarish.", "Watcher bilan computed vazifasini bajarish."],
      advanced: ["Shallow reactive APIlarni chuqur object graph ichida aralashtirish.", "SSR hydration mismatch sabablarini tekshirmaslik."],
    },
    "react-native": {
      intern: ["Web CSS propertylarini RN style bilan adashtirish.", "Textni `Text` componentisiz render qilish."],
      middle: ["Katta list uchun `ScrollView` ishlatish.", "Permission denied holatini UI flow sifatida ko'rmaslik."],
      advanced: ["Dev mode FPSga qarab production xulosa qilish.", "Native module qo'shishdan oldin mavjud librarylarni tekshirmaslik."],
    },
  };
  return specific[framework][level];
}

function interviewQuestions(framework, level) {
  const bank = {
    nextjs: {
      intern: [
        qa("Next.js Reactdan nimasi bilan farq qiladi?", "Next.js React ustiga routing, rendering, data fetching va optimizatsiya konvensiyalarini qo'shadi.", "React UI library; Next.js esa framework. React component yozasiz, Next.js esa route, server rendering, image/font, metadata, deployment kabi platform vazifalarini boshqaradi."),
        qa("`page.tsx` va `layout.tsx` farqi nima?", "`page.tsx` route UI, `layout.tsx` esa segment wrapperi.", "`page.tsx` route'ni public qiladi. `layout.tsx` child route'lar orasida saqlanadi va navigationda qayta mount bo'lmasligi mumkin."),
        qa("Qachon `'use client'` kerak?", "State, effect, event handler yoki browser API kerak bo'lsa.", "Server Component default. Interaktiv elementlar client boundaryda bo'ladi, lekin boundary imkon qadar pastda qolishi kerak."),
        qa("`next/link` nima uchun kerak?", "Ichki navigatsiyani optimallashtiradi.", "`Link` client-side navigation, prefetch va App Router bilan integratsiyani beradi."),
      ],
      middle: [
        qa("Server Action va Route Handler farqi nima?", "Server Action mutation/form uchun, Route Handler public API/webhook uchun.", "Server Action component tree va form flow bilan yaqin. Route Handler HTTP endpoint sifatida tashqi clientlar uchun mos."),
        qa("Streaming nima beradi?", "Sekin data kelguncha UI qismlarini bosqichma-bosqich ko'rsatadi.", "`loading.tsx` yoki `Suspense` userga tezroq feedback beradi va route'ni to'liq bloklanishdan saqlaydi."),
        qa("Cache invalidation qachon kerak?", "Mutationdan keyin eski data ko'rinmasligi uchun.", "`revalidatePath` yoki `revalidateTag` yozilgan data modelga qarab ishlatiladi."),
        qa("Authni qayerda tekshirish kerak?", "Serverdagi data/mutation nuqtasida.", "Proxy foydali, lekin yagona himoya emas. Server Component, Action yoki Route Handler ichida qayta tekshiruv bo'lishi kerak."),
      ],
      advanced: [
        qa("RSC payload nima?", "Serverda render qilingan component daraxtining clientga uzatiladigan formatidir.", "U server component resultlarini va client component placeholder/reference'larini olib yuradi."),
        qa("Client boundary bundlega qanday ta'sir qiladi?", "Boundary yuqoriga chiqqan sari ko'proq subtree client JSga aylanadi.", "Shuning uchun interaktivlikni leaf componentlarga yaqin joylashtirish kerak."),
        qa("Bundle analysisda nimani qidirasiz?", "Og'ir dependency qaysi route va import zanjiri orqali kelayotganini.", "Maqsad dependency yo'qotish, dynamic import, serverga ko'chirish yoki boundaryni ajratish."),
        qa("Next.js architecture reviewda eng muhim savol nima?", "Data, cache, auth va client boundary qayerda?", "Bu to'rttasi performance, security va maintainabilityni belgilaydi."),
      ],
    },
    vue: {
      intern: [
        qa("SFC nima?", "Template, script va style bitta `.vue` faylda jamlangan component format.", "SFC component logic, markup va scoped style chegarasini aniq qiladi va build tool orqali compile bo'ladi."),
        qa("`ref` va `reactive` farqi nima?", "`ref` qiymatni `.value` bilan o'raydi, `reactive` objectni Proxy qiladi.", "Template ichida ref unwrap bo'ladi, scriptda esa `.value` kerak."),
        qa("`v-if` va `v-show` farqi?", "`v-if` mount/unmount qiladi, `v-show` CSS display bilan yashiradi.", "Tez-tez toggle bo'lsa `v-show`, shart kam o'zgarsa `v-if` mos bo'lishi mumkin."),
        qa("Propsni child mutate qilsa bo'ladimi?", "Yo'q, event emit qilib parent state yangilaydi.", "One-way data flow debuggingni osonlashtiradi."),
      ],
      middle: [
        qa("Composable nima?", "Reusable reactive logic function.", "`useFetch`, `useWindowWidth`, `useAuth` kabi composablelar state, computed, watcher va lifecycle logicni componentdan ajratadi."),
        qa("Pinia qachon kerak?", "Shared domain state bir nechta component/route orasida ishlatilsa.", "Local UI state componentda qoladi, global store faqat haqiqiy shared state uchun."),
        qa("Watcher va computed farqi?", "Computed derived value, watcher side effect.", "Agar qiymat boshqa qiymatlardan hisoblanayotgan bo'lsa computed; API call/log/storage kabi side effect bo'lsa watcher."),
        qa("Vue Router guard qachon ishlatiladi?", "Navigationdan oldin auth, role yoki precondition tekshirish uchun.", "Guard redirect qaytarishi yoki navigationni to'xtatishi mumkin."),
      ],
      advanced: [
        qa("Vue reactivity qanday ishlaydi?", "Read dependency track qiladi, write effectlarni trigger qiladi.", "Ref getter/setter, reactive Proxy orqali dependency graph quriladi."),
        qa("Hydration mismatch nima?", "Server HTML va client render natijasi mos kelmasligi.", "Random value, time, browser-only data yoki conditional render mismatch sabab bo'lishi mumkin."),
        qa("Async component performancega qanday yordam beradi?", "Kam ishlatiladigan componentni alohida chunk qilib kech yuklaydi.", "Route-level split initial bundle hajmini kamaytiradi."),
        qa("Vue architectureda composable va store chegarasi qanday?", "Composable behavior/side effect, store shared domain state.", "Chegara aniq bo'lsa test va refactor oson bo'ladi."),
      ],
    },
    "react-native": {
      intern: [
        qa("React Native WebViewmi?", "Yo'q, React componentlar native iOS/Android viewlarga render bo'ladi.", "JS React daraxtni boshqaradi, native platform esa haqiqiy UI elementlarni chizadi."),
        qa("`View` va `Text` nima?", "`View` container, `Text` matn render qilish uchun.", "RN'da matn `Text` ichida bo'lishi kerak."),
        qa("Styling web CSSdan nimasi bilan farq qiladi?", "Style JS object, property subset va Flexbox asosida.", "Class selector va cascade yo'q; StyleSheet yoki inline object ishlatiladi."),
        qa("Platform farqi qachon chiqadi?", "Permission, navigation, status bar, keyboard, gesture va native UI xatti-harakatlarida.", "Buni test matrixda iOS/Android bo'yicha tekshirish kerak."),
      ],
      middle: [
        qa("React Navigation nima beradi?", "Stack, tabs, drawer va screen navigation patternlarini.", "Mobile app ko'p screenli bo'lgani uchun navigation state asosiy arxitektura qismidir."),
        qa("FlatList va ScrollView farqi?", "FlatList visible itemlarni optimallashtirib render qiladi, ScrollView hammasini render qiladi.", "Katta list uchun FlatList yoki virtualized yechim kerak."),
        qa("Permission denied holatini qanday ko'rasiz?", "Normal user flow sifatida.", "Explain, ask, denied UI, settings recovery path bo'lishi kerak."),
        qa("Release build nega muhim?", "Dev mode performance productionga o'xshamaydi.", "Profiling va smoke test release buildda qilinadi."),
      ],
      advanced: [
        qa("JS thread va UI thread farqi?", "JS thread React/business logic, UI thread native drawing/animation ishlarini bajaradi.", "JS thread bloklansa touch response va JS-driven animation yomonlashadi."),
        qa("New Architecture nimalardan iborat?", "Fabric, TurboModules va Codegen kabi qismlardan.", "Maqsad native integratsiyani tezroq, typed va samaraliroq qilish."),
        qa("Offline syncda eng qiyin narsa nima?", "Conflict resolution va userga ishonchli feedback.", "Optimistic UI, mutation queue, retry va reconcile strategy kerak."),
        qa("Production RN monitoringda nimalar muhim?", "Crash-free users, startup time, JS bundle size, FPS va API error rate.", "Mobile release faqat build upload emas, health monitoring bilan tugaydi."),
      ],
    },
  };
  return bank[framework][level];
}

function qa(q, short, long) {
  return { q, short, long };
}
