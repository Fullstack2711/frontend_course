# Forms, Watchers va Lifecycle

> Vue.js - Middle daraja darsi.

---

## Maqsad

- `v-model` form state bilan inputni ikki tomonlama bog'laydi; validation esa schema yoki composable bilan ajratiladi.
- `watch` aniq source o'zgarganda side effect uchun, `watchEffect` esa dependencylarni avtomatik track qilish uchun.
- Lifecycle hooklar DOM, subscription, timer va external integrationlarni to'g'ri ulash/uzish uchun kerak.

## Mental model

Composable va storelar stateful logicni componentdan ajratadi, router esa URLni UI state bilan bog'laydi.

## Kod namunasi

```vue
<script setup>
import { ref, watch } from "vue";

const search = ref("");
watch(search, async (value, _, onCleanup) => {
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  await fetch("/api/search?q=" + value, { signal: controller.signal });
});
</script>
```

## Amaliy qoidalar

- Feature flowlarni loading, error, empty, success holatlari bilan yoping.
- Data, UI va side effect chegaralarini alohida saqlang.
- Reactive objectni destructuring qilganda ehtiyot bo'ling.
- Composable nomini `use...` bilan boshlang.

## Common mistakes

- Hamma state'ni Pinia storega chiqarish.
- Watcher bilan computed vazifasini bajarish.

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
- [Vue Guide](https://vuejs.org/guide/introduction.html)
- [Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)
- [Components Basics](https://vuejs.org/guide/essentials/component-basics)
- [Routing](https://vuejs.org/guide/scaling-up/routing)
