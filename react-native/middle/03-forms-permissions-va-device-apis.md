# Forms, Permissions va Device APIs

> React Native - Middle daraja darsi.

---

## Maqsad

- Camera, location, contacts, notifications kabi device APIlar permission, platform policy va fallback UI bilan birga rejalashtiriladi.
- Form validation mobile keyboard turi, input accessory, focus order va submit affordance bilan bog'liq.
- Permission denied holati xato emas, normal user path sifatida ko'riladi.

## Mental model

Mobile UX navigation, network, permissions, storage va device lifecycle bilan birga o'ylanadi.

## Kod namunasi

```txt
Permission UX:
1. Explain why the app needs access.
2. Ask permission at the moment of need.
3. Handle denied and blocked states.
4. Provide a settings recovery path.
```

## Amaliy qoidalar

- Feature flowlarni loading, error, empty, success holatlari bilan yoping.
- Data, UI va side effect chegaralarini alohida saqlang.
- Release buildda sinamasdan performance xulosa qilmang.
- Platform farqlarini UX requirement sifatida yozing.

## Common mistakes

- Katta list uchun `ScrollView` ishlatish.
- Permission denied holatini UI flow sifatida ko'rmaslik.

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
