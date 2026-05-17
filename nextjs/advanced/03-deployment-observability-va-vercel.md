# Deployment, Observability va Vercel

> Next.js - Advanced daraja darsi.

---

## Maqsad

- Production Next.js app uchun build output, serverless/runtime chegaralari, logs, tracing va cache invalidation monitoring birga rejalashtiriladi.
- Vercel Next.js uchun image optimization, functions, edge/network, analytics va preview deploy flow'ni zero-configga yaqin qiladi.
- Release checklist: env parity, migration, cache tags, auth regression, error boundary, 404/500, observability dashboard.

## Mental model

Architecture RSC boundary, cache boundary va deployment runtime boundarylarini ongli boshqarishdan iborat.

## Kod namunasi

```txt
Deployment checklist:
- env vars synced
- build passes
- db migrations applied
- auth checked in server paths
- slow routes have loading states
- logs and alerts configured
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
