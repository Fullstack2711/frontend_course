# Server va Client Component Asoslari

> Next.js - Intern daraja darsi.

---

## Maqsad

- App Router'da componentlar default Server Component hisoblanadi; ular browserga JavaScript yubormasdan serverda render bo'ladi.
- `useState`, `useEffect`, browser API yoki event handler kerak bo'lsa fayl boshiga `'use client'` yoziladi.
- Client Componentni imkon qadar pastga tushirish kerak: katta page serverda, kichik interaktiv qism clientda qoladi.

## Mental model

Next.js app - route segmentlar daraxti. Har segment UI, metadata va loading/error state egasi bo'lishi mumkin.

## Kod namunasi

```tsx
// app/ui/counter.tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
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
