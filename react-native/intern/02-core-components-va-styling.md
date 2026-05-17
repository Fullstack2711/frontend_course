# Core Components va Styling

> React Native - Intern daraja darsi.

---

## Maqsad

- `View`, `Text`, `Image`, `TextInput`, `Pressable`, `ScrollView`, `FlatList` React Native UI'ning asosiy qurilish bloklari.
- CSS emas, JavaScript object style ishlatiladi; layout odatda Flexbox asosida quriladi.
- Text har doim `Text` ichida bo'lishi kerak, webdagi `div/span` mental modelini to'g'ridan-to'g'ri olib kelmang.

## Mental model

React Native componentlar native viewlarga xaritalanadi; UI web DOM emas, iOS/Android viewlardan iborat.

## Kod namunasi

```tsx
import { StyleSheet, Text, View } from "react-native";

export function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order #42</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 8, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "700" },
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
