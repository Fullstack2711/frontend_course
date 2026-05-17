# Pinia State Management

> Vue.js - Middle daraja darsi.

---

## Maqsad

- Pinia Vue ecosystemida rasmiy state management yo'li sifatida ishlatiladi; store domain state uchun, local component state esa componentda qoladi.
- Store action async bo'lishi mumkin, getter derived state beradi, state serializable bo'lishi debuggingni osonlashtiradi.
- Anti-pattern: har bir input qiymatini global store'ga chiqarish. Global store shared domain state uchun.

## Mental model

Composable va storelar stateful logicni componentdan ajratadi, router esa URLni UI state bilan bog'laydi.

## Kod namunasi

```ts
import { defineStore } from "pinia";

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
});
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
