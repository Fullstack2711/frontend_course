# React Native Nima va Environment

> React Native - Intern daraja darsi.

---

## Maqsad

- React Native React mental modelini iOS va Android native viewlariga bog'laydi; bu WebView emas.
- Expo tez boshlash va managed workflow uchun qulay, React Native CLI esa native konfiguratsiya nazorati ko'proq kerak bo'lganda ishlatiladi.
- Intern uchun asos: emulator/simulator, dev menu, Metro bundler, platform farqlarini tushunish.

## Mental model

React Native componentlar native viewlarga xaritalanadi; UI web DOM emas, iOS/Android viewlardan iborat.

## Kod namunasi

```tsx
import { Text, View } from "react-native";

export default function App() {
  return (
    <View>
      <Text>Salom mobile</Text>
    </View>
  );
}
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
