# Template Syntax, Directives va Events

> Vue.js - Intern daraja darsi.

---

## Maqsad

- Vue template HTML'ga o'xshaydi, lekin `v-bind`, `v-on`, `v-if`, `v-for`, `v-model` kabi directive'lar bilan reactive UI yoziladi.
- `:` shorthand bind uchun, `@` shorthand event uchun ishlatiladi.
- Template ichida murakkab biznes logic emas, o'qilishi oson expression va computed qiymatlar ishlatiladi.

## Mental model

Vue component reactive state o'qiydi, state o'zgarsa template avtomatik yangilanadi.

## Kod namunasi

```vue
<script setup>
const user = { name: "Ali", active: true };
function save() {
  console.log("saved");
}
</script>

<template>
  <button :disabled="!user.active" @click="save">
    Save {{ user.name }}
  </button>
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
