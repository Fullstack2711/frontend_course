# Production Architecture va CI

> React Native - Advanced daraja darsi.

---

## Maqsad

- Production RN app feature modules, navigation boundary, API layer, design system va release automationga ega bo'lishi kerak.
- CI pipeline lint/test/typecheck, iOS/Android build, signing, artifact upload va store distributionni boshqaradi.
- Release health crash-free users, startup time, JS bundle size, screen transition FPS va API error rate bilan kuzatiladi.

## Mental model

Performance JS thread, UI thread, native module boundary va release pipeline orqali boshqariladi.

## Kod namunasi

```txt
Mobile release checklist:
- version and build number bumped
- env points to production
- release build smoke tested
- crash reporting enabled
- deep links verified
- store metadata ready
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
