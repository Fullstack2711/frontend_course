# Next.js Nima va Qachon Ishlatiladi

> Next.js - Intern daraja darsi.

---

## Maqsad

- Next.js React uchun full-stack framework bo'lib, routing, rendering, data fetching, image/font optimizatsiya va deployment konvensiyalarini bitta tizimga yig'adi.
- Intern bosqichida maqsad frameworkni React ustiga qo'shilgan magic sifatida emas, file-system routing va server/client chegaralari bor platforma sifatida tushunish.
- App Router `app/` papkasidagi `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx` kabi fayl konvensiyalari bilan ishlaydi.

## Mental model

Next.js app - route segmentlar daraxti. Har segment UI, metadata va loading/error state egasi bo'lishi mumkin.

## Kod namunasi

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <p>Bu sahifa app/page.tsx orqali ochiladi.</p>
    </main>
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
