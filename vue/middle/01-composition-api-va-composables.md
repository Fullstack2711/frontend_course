# Composition API va Composables

> Vue.js - Middle daraja darsi.

---

## Maqsad

- Composable - `useSomething()` ko'rinishidagi function bo'lib, reactive state va lifecycle logicni qayta ishlatishga yordam beradi.
- Composition API katta component ichidagi feature logicni mavzu bo'yicha ajratadi: form, network, keyboard, storage.
- Composable pure bo'lishi shart emas, lekin side effectlari aniq va cleanup bilan boshqarilgan bo'lishi kerak.

## Mental model

Composable va storelar stateful logicni componentdan ajratadi, router esa URLni UI state bilan bog'laydi.

## Kod namunasi

```ts
import { onMounted, onUnmounted, ref } from "vue";

export function useWindowWidth() {
  const width = ref(window.innerWidth);
  const update = () => (width.value = window.innerWidth);

  onMounted(() => window.addEventListener("resize", update));
  onUnmounted(() => window.removeEventListener("resize", update));

  return { width };
}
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
