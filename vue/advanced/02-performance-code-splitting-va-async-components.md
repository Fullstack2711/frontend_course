# Performance, Code Splitting va Async Components

> Vue.js - Advanced daraja darsi.

---

## Maqsad

- Performance Vue appda initial bundle, route split, component split, list rendering va reactive update scope bilan o'lchanadi.
- `defineAsyncComponent` yoki router-level lazy import katta featurelarni kerak bo'lganda yuklaydi.
- `v-memo`, stable props va virtual list katta UI'larda re-render narxini pasaytiradi.

## Mental model

Vue performance dependency tracking, render effect va component boundarylarni tushunishga tayanadi.

## Kod namunasi

```ts
import { defineAsyncComponent } from "vue";

export const ReportsPanel = defineAsyncComponent(() =>
  import("./ReportsPanel.vue")
);
```

## Amaliy qoidalar

- Performance qarorini o'lchovsiz qabul qilmang.
- Architecture qarori dependency direction va testability bilan tekshirilsin.
- Reactive objectni destructuring qilganda ehtiyot bo'ling.
- Composable nomini `use...` bilan boshlang.

## Common mistakes

- Shallow reactive APIlarni chuqur object graph ichida aralashtirish.
- SSR hydration mismatch sabablarini tekshirmaslik.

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
