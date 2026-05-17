# Performance: JS Thread va UI Thread

> React Native - Advanced daraja darsi.

---

## Maqsad

- RN performance 60 FPS maqsadiga boradi: har frame taxminan 16.67ms ichida tayyor bo'lishi kerak.
- JS thread business logic va React render ishini qiladi; UI thread native drawing va gesture/scroll kabi ishlarni bajaradi.
- Og'ir render, `console.log`, yomon FlatList config va JS-driven animation frame dropga olib keladi.

## Mental model

Performance JS thread, UI thread, native module boundary va release pipeline orqali boshqariladi.

## Kod namunasi

```tsx
// FlatList performance checklist
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={renderItem}
  getItemLayout={(_, index) => ({ length: 72, offset: 72 * index, index })}
  removeClippedSubviews
/>
```

## Amaliy qoidalar

- Performance qarorini o'lchovsiz qabul qilmang.
- Architecture qarori dependency direction va testability bilan tekshirilsin.
- Release buildda sinamasdan performance xulosa qilmang.
- Platform farqlarini UX requirement sifatida yozing.

## Common mistakes

- Dev mode FPSga qarab production xulosa qilish.
- Native module qo'shishdan oldin mavjud librarylarni tekshirmaslik.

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
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Core Components and APIs](https://reactnative.dev/docs/components-and-apis)
- [Navigation](https://reactnative.dev/docs/navigation)
- [Performance](https://reactnative.dev/docs/performance)
