# Forms, Server Actions va Route Handlers

> Next.js - Middle daraja darsi.

---

## Maqsad

- Server Action form mutation uchun qulay: form submit, DB write, `revalidatePath` yoki `revalidateTag` bir joyda turadi.
- Route Handler (`route.ts`) public API, webhook, file upload, streaming yoki tashqi clientlar uchun to'g'ri tanlov.
- Form action progressive enhancement beradi, lekin validation har doim server tomonda qayta tekshiriladi.

## Mental model

Data imkon qadar serverga yaqin turadi, interaktivlik esa kichik client boundarylarda qoladi.

## Kod namunasi

```tsx
// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  if (!title) return { error: "Title required" };
  await db.task.create({ data: { title } });
  revalidatePath("/tasks");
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
