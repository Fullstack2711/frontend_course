# Lists, Networking va Storage

> React Native - Middle daraja darsi.

---

## Maqsad

- `FlatList` katta ro'yxatlar uchun, `ScrollView` esa kichik static content uchun.
- Network state loading/error/empty/success bo'limlariga ajratiladi; retry va offline holatlar mobile uchun muhim.
- Persistent storage uchun AsyncStorage yoki secure storage turini data sezgirligiga qarab tanlang.

## Mental model

Mobile UX navigation, network, permissions, storage va device lifecycle bilan birga o'ylanadi.

## Kod namunasi

```tsx
import { FlatList, Text } from "react-native";

export function UsersList({ users }: { users: User[] }) {
  return (
    <FlatList
      data={users}
      keyExtractor={(user) => user.id}
      renderItem={({ item }) => <Text>{item.name}</Text>}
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
