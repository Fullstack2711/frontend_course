# Native Modules va New Architecture

> React Native - Advanced daraja darsi.

---

## Maqsad

- Native module kerak bo'lganda JS va platform API orasida typed bridge/JSI qatlam yaratiladi.
- New Architecture Fabric renderer, TurboModules va Codegen orqali native integratsiyani tezroq va type-safe qilishga qaratilgan.
- Advanced qoida: native code qo'shishdan oldin community library, Expo module yoki platform API wrapper bor-yo'qligini tekshiring.

## Mental model

Performance JS thread, UI thread, native module boundary va release pipeline orqali boshqariladi.

## Kod namunasi

```txt
Native integration decision:
- Can Expo/community library solve it?
- Is performance/native API access required?
- Can the module be isolated and tested?
- Does it need iOS and Android parity?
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
