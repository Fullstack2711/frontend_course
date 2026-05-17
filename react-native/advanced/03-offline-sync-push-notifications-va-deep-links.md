# Offline Sync, Push Notifications va Deep Links

> React Native - Advanced daraja darsi.

---

## Maqsad

- Mobile app har doim online deb hisoblanmaydi; queue, retry, conflict resolution va local cache strategy kerak.
- Push notification app lifecycle bilan kesishadi: foreground, background, killed state alohida testlanadi.
- Deep link auth, navigation state va deferred action bilan bog'lanadi.

## Mental model

Performance JS thread, UI thread, native module boundary va release pipeline orqali boshqariladi.

## Kod namunasi

```txt
Offline mutation model:
local write -> queue -> optimistic UI -> sync worker -> server ack -> reconcile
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
