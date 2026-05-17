# Debugging va Release Builds

> React Native - Middle daraja darsi.

---

## Maqsad

- Dev mode performance productionga o'xshamaydi; release buildda test qilish shart.
- Metro cache, native build cache, simulator state, device logs va network inspector debugging workflowga kiradi.
- Crash reproduksiya uchun device, OS version, app build, steps, logs va breadcrumbs yozib olinadi.

## Mental model

Mobile UX navigation, network, permissions, storage va device lifecycle bilan birga o'ylanadi.

## Kod namunasi

```bash
# Android release smoke test
cd android
./gradlew assembleRelease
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
