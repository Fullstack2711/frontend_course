# Vue.js Nima va SFC Tuzilishi

> Vue.js - Intern daraja darsi.

---

## Maqsad

- Vue progressive framework: oddiy interactive widgetdan tortib full SPA/SSR appgacha ishlatiladi.
- Single-File Component (`.vue`) template, script va style'ni bitta component chegarasida saqlaydi.
- Intern bosqichida Options API va Composition API farqini bilish kerak, lekin yangi full app uchun Composition API + `<script setup>` odatiy tanlov.

## Mental model

Vue component reactive state o'qiydi, state o'zgarsa template avtomatik yangilanadi.

## Kod namunasi

```vue
<script setup>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>
```

## Amaliy qoidalar

- Small examples yozing, lekin naming va folder tartibini productionga yaqin tuting.
- Har darsdan keyin kamida bitta mini UI state qo'shing.
- Reactive objectni destructuring qilganda ehtiyot bo'ling.
- Composable nomini `use...` bilan boshlang.

## Common mistakes

- Propsni child component ichida mutate qilish.
- `ref` qiymatini scriptda `.value` yozmasdan ishlatish.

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
