# Platform Differences va Safe Area

> React Native - Intern daraja darsi.

---

## Maqsad

- iOS va Android typography, status bar, back button, permissions, navigation va gesture xatti-harakatlarida farq qiladi.
- `Platform.select` kichik farqlar uchun, alohida `.ios.tsx` / `.android.tsx` fayllar esa katta farqlar uchun ishlatiladi.
- Safe area, notch va status bar hisobga olinmasa premium mobile UI tez buziladi.

## Mental model

React Native componentlar native viewlarga xaritalanadi; UI web DOM emas, iOS/Android viewlardan iborat.

## Kod namunasi

```tsx
import { Platform } from "react-native";

const shadow = Platform.select({
  ios: { shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12 },
  android: { elevation: 4 },
});
```

## Amaliy qoidalar

- Small examples yozing, lekin naming va folder tartibini productionga yaqin tuting.
- Har darsdan keyin kamida bitta mini UI state qo'shing.
- Release buildda sinamasdan performance xulosa qilmang.
- Platform farqlarini UX requirement sifatida yozing.

## Common mistakes

- Web CSS propertylarini RN style bilan adashtirish.
- Textni `Text` componentisiz render qilish.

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
