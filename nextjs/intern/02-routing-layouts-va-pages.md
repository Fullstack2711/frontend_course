# Routing, Layouts va Pages

> Next.js - Intern daraja darsi.

---

## Maqsad

- `page.tsx` route'ni public qiladi, `layout.tsx` esa shu segment va uning child route'lari uchun doimiy wrapper bo'ladi.
- Dynamic segmentlar `[id]`, catch-all segmentlar `[...slug]`, route group esa `(marketing)` kabi URL'ga ta'sir qilmaydigan papkalar bilan belgilanadi.
- Intern uchun eng muhim qoida: UI papka strukturasi bilan URL strukturasi orasidagi bog'lanishni ko'z bilan ko'ra olish.

## Mental model

Next.js app - route segmentlar daraxti. Har segment UI, metadata va loading/error state egasi bo'lishi mumkin.

## Kod namunasi

```tsx
// app/users/[id]/page.tsx
export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>User: {id}</h1>;
}
```

## Amaliy qoidalar

- Small examples yozing, lekin naming va folder tartibini productionga yaqin tuting.
- Har darsdan keyin kamida bitta mini UI state qo'shing.
- Server-only secretlarni clientga chiqarmang.
- Client Component boundaryni pastga tushiring.

## Common mistakes

- Har componentga `'use client'` qo'yish.
- `page.tsx` va `layout.tsx` vazifasini aralashtirish.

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
