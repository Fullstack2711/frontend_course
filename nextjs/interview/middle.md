# Next.js Interview - Middle

> Middle daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: Server Action va Route Handler farqi nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Server Action mutation/form uchun, Route Handler public API/webhook uchun.

### To'liq tushuntirish

Server Action component tree va form flow bilan yaqin. Route Handler HTTP endpoint sifatida tashqi clientlar uchun mos.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: Streaming nima beradi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Sekin data kelguncha UI qismlarini bosqichma-bosqich ko'rsatadi.

### To'liq tushuntirish

`loading.tsx` yoki `Suspense` userga tezroq feedback beradi va route'ni to'liq bloklanishdan saqlaydi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: Cache invalidation qachon kerak?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Mutationdan keyin eski data ko'rinmasligi uchun.

### To'liq tushuntirish

`revalidatePath` yoki `revalidateTag` yozilgan data modelga qarab ishlatiladi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: Authni qayerda tekshirish kerak?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Serverdagi data/mutation nuqtasida.

### To'liq tushuntirish

Proxy foydali, lekin yagona himoya emas. Server Component, Action yoki Route Handler ichida qayta tekshiruv bo'lishi kerak.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
