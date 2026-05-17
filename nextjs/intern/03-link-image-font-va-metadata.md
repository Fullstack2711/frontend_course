# Link, Image, Font va Metadata

> Next.js - Intern daraja darsi.

---

## Maqsad

- `next/link` client-side navigation va prefetch optimizatsiyasini beradi; oddiy ichki linklar uchun `a` emas, `Link` ishlatish odatiy yo'l.
- `next/image` width/height, responsive sizing va format optimizatsiyasi orqali CLS va LCP muammolarini kamaytiradi.
- `metadata` export'i route segmentlari bo'yicha title, description, open graph va robots sozlamalarini deklarativ qiladi.

## Mental model

Next.js app - route segmentlar daraxti. Har segment UI, metadata va loading/error state egasi bo'lishi mumkin.

## Kod namunasi

```tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Products",
  description: "Product catalog",
};

export default function ProductsPage() {
  return (
    <section>
      <Link href="/products/1">Open product</Link>
      <Image src="/hero.jpg" alt="Product" width={1200} height={640} priority />
    </section>
  );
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
