# Data Fetching va Streaming

> Next.js - Middle daraja darsi.

---

## Maqsad

- Server Component ichida `async` function qilib `await fetch(...)` yoki DB query ishlatish mumkin; secretlar client bundle'ga chiqmaydi.
- Sekin data route'ni bloklasa, `loading.tsx` yoki `Suspense` boundary bilan streaming qilinadi.
- Parallel fetching `Promise.all` bilan waterfall'ni kamaytiradi; lekin auth va access check har query yaqinida qolishi kerak.

## Mental model

Data imkon qadar serverga yaqin turadi, interaktivlik esa kichik client boundarylarda qoladi.

## Kod namunasi

```tsx
import { Suspense } from "react";

async function Orders() {
  const data = await fetch("https://api.example.com/orders");
  const orders = await data.json();
  return <pre>{JSON.stringify(orders, null, 2)}</pre>;
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading orders...</p>}>
      <Orders />
    </Suspense>
  );
}
```

## Amaliy qoidalar

- Feature flowlarni loading, error, empty, success holatlari bilan yoping.
- Data, UI va side effect chegaralarini alohida saqlang.
- Server-only secretlarni clientga chiqarmang.
- Client Component boundaryni pastga tushiring.

## Common mistakes

- Mutationdan keyin cache invalidationni unutish.
- Authni faqat proxy/middlewarega ishonib qo'yish.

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
- [Next.js Docs](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Server and Client Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
