# Reactivity: ref, reactive va computed

> Vue.js - Intern daraja darsi.

---

## Maqsad

- `ref()` primitive yoki object qiymatni `.value` orqali reactive qiladi; template ichida `.value` yozilmaydi.
- `reactive()` objectni Proxy orqali reactive qiladi, lekin destructuring qilganda tracking yo'qolishi mumkin.
- `computed()` derived state uchun, method esa user action yoki qayta hisoblash arzon bo'lganda ishlatiladi.

## Mental model

Vue component reactive state o'qiydi, state o'zgarsa template avtomatik yangilanadi.

## Kod namunasi

```vue
<script setup>
import { computed, ref } from "vue";

const price = ref(120);
const quantity = ref(2);
const total = computed(() => price.value * quantity.value);
</script>

<template>
  <p>Total: {{ total }}</p>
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
