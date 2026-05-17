# State, Events va Inputs

> React Native - Intern daraja darsi.

---

## Maqsad

- React state va props RN'da ham bir xil, lekin input, keyboard va touch interaction mobile cheklovlari bilan keladi.
- `Pressable` touch state'larni boshqarish uchun mos, `TextInput` controlled yoki uncontrolled bo'lishi mumkin.
- Keyboard overlay, focus, safe area va platform gestures UI sifatiga katta ta'sir qiladi.

## Mental model

React Native componentlar native viewlarga xaritalanadi; UI web DOM emas, iOS/Android viewlardan iborat.

## Kod namunasi

```tsx
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export function LoginForm() {
  const [email, setEmail] = useState("");
  return (
    <View>
      <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Pressable onPress={() => console.log(email)}>
        <Text>Continue</Text>
      </Pressable>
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
