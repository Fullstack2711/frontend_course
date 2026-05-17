# Navigation: Stack, Tabs va Params

> React Native - Middle daraja darsi.

---

## Maqsad

- Mobile app odatda bir nechta screenlardan iborat; React Navigation stack, tabs va drawer patternlarini beradi.
- Native stack navigator iOS/Android native navigation APIlariga yaqin ishlaydi va transition performance yaxshi bo'ladi.
- Params serializable bo'lishi, deep link va state restorationga mos bo'lishi kerak.

## Mental model

Mobile UX navigation, network, permissions, storage va device lifecycle bilan birga o'ylanadi.

## Kod namunasi

```tsx
import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native";

export function HomeScreen() {
  const navigation = useNavigation();
  return (
    <Button
      title="Open profile"
      onPress={() => navigation.navigate("Profile", { id: "42" })}
    />
  );
}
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
