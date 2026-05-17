# Vue Router, Layouts va Guards

> Vue.js - Middle daraja darsi.

---

## Maqsad

- SPA routing browser History API bilan URL va component view'ni sinxron qiladi; Vue uchun rasmiy yechim Vue Router.
- Route guard auth, role, unsaved changes yoki data precondition uchun ishlatiladi.
- Layout pattern odatda route meta, nested routes yoki wrapper componentlar orqali quriladi.

## Mental model

Composable va storelar stateful logicni componentdan ajratadi, router esa URLni UI state bilan bog'laydi.

## Kod namunasi

```ts
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !authStore.user) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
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
