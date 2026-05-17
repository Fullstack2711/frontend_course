# Caching, Revalidation va Rendering Strategiyasi

> Next.js - Middle daraja darsi.

---

## Maqsad

- Next.js rendering qarorlari data tabiati bilan belgilanadi: static content, stale bo'lishi mumkin content, yoki har requestda fresh content.
- `use cache`, `cacheLife`, `cacheTag`, `revalidatePath`, `revalidateTag` kabi APIlar cache qoidalarini kodga yaqin tutadi.
- Qoidani yodlang: cache performance vositasi, authorization o'rnini bosmaydi.

## Mental model

Data imkon qadar serverga yaqin turadi, interaktivlik esa kichik client boundarylarda qoladi.

## Kod namunasi

```tsx
import { cacheLife, cacheTag } from "next/cache";

export async function ProductList() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const products = await getProducts();
  return products.map((product) => <article key={product.id}>{product.name}</article>);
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
