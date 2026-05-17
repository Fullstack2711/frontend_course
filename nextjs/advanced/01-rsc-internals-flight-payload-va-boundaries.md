# RSC Internals, Flight Payload va Boundaries

> Next.js - Advanced daraja darsi.

---

## Maqsad

- React Server Components UI daraxtining serverda render qilingan qismini RSC payload orqali clientga uzatadi.
- Client boundary JavaScript bundle hajmini belgilaydi: bitta yuqori `'use client'` butun subtree'ni clientga tortishi mumkin.
- Advanced mental model: server daraxt data va markupga yaqin, client daraxt interaction va browser state'ga yaqin.

## Mental model

Architecture RSC boundary, cache boundary va deployment runtime boundarylarini ongli boshqarishdan iborat.

## Kod namunasi

```tsx
// Server Component
import LikeButton from "./LikeButton";

export default async function PostPage() {
  const post = await getPost();
  return <LikeButton likes={post.likes} />;
}
```

## Amaliy qoidalar

- Performance qarorini o'lchovsiz qabul qilmang.
- Architecture qarori dependency direction va testability bilan tekshirilsin.
- Server-only secretlarni clientga chiqarmang.
- Client Component boundaryni pastga tushiring.

## Common mistakes

- Bundle muammosini faqat minify bilan hal qilishga urinish.
- RSC boundaryni project boshida rejalashtirmaslik.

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
