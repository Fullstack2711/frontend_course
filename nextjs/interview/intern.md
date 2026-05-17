# Next.js Interview - Intern

> Intern daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: Next.js Reactdan nimasi bilan farq qiladi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Next.js React ustiga routing, rendering, data fetching va optimizatsiya konvensiyalarini qo'shadi.

### To'liq tushuntirish

React UI library; Next.js esa framework. React component yozasiz, Next.js esa route, server rendering, image/font, metadata, deployment kabi platform vazifalarini boshqaradi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: `page.tsx` va `layout.tsx` farqi nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

`page.tsx` route UI, `layout.tsx` esa segment wrapperi.

### To'liq tushuntirish

`page.tsx` route'ni public qiladi. `layout.tsx` child route'lar orasida saqlanadi va navigationda qayta mount bo'lmasligi mumkin.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: Qachon `'use client'` kerak?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

State, effect, event handler yoki browser API kerak bo'lsa.

### To'liq tushuntirish

Server Component default. Interaktiv elementlar client boundaryda bo'ladi, lekin boundary imkon qadar pastda qolishi kerak.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: `next/link` nima uchun kerak?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Ichki navigatsiyani optimallashtiradi.

### To'liq tushuntirish

`Link` client-side navigation, prefetch va App Router bilan integratsiyani beradi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
