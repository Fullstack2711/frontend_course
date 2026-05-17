# Architecture Patterns va Testing

> Next.js - Advanced daraja darsi.

---

## Maqsad

- Katta Next.js app route-centric bo'ladi: route segment UI, server actions, data access va domain logic chegaralari aniq bo'lishi kerak.
- Testing piramidasi: pure function/unit, component interaction, route handler/action integration, critical e2e flow.
- Anti-pattern: barcha data fetchingni global client store'ga tashlash. Server-first data model Next.js kuchidan foydalanadi.

## Mental model

Architecture RSC boundary, cache boundary va deployment runtime boundarylarini ongli boshqarishdan iborat.

## Kod namunasi

```txt
Feature boundary:
app/dashboard/page.tsx
features/dashboard/components/
features/dashboard/actions.ts
features/dashboard/data.ts
features/dashboard/schema.ts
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
