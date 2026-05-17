# Next.js Interview - Advanced

> Advanced daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: RSC payload nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Serverda render qilingan component daraxtining clientga uzatiladigan formatidir.

### To'liq tushuntirish

U server component resultlarini va client component placeholder/reference'larini olib yuradi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: Client boundary bundlega qanday ta'sir qiladi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Boundary yuqoriga chiqqan sari ko'proq subtree client JSga aylanadi.

### To'liq tushuntirish

Shuning uchun interaktivlikni leaf componentlarga yaqin joylashtirish kerak.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: Bundle analysisda nimani qidirasiz?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Og'ir dependency qaysi route va import zanjiri orqali kelayotganini.

### To'liq tushuntirish

Maqsad dependency yo'qotish, dynamic import, serverga ko'chirish yoki boundaryni ajratish.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: Next.js architecture reviewda eng muhim savol nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Data, cache, auth va client boundary qayerda?

### To'liq tushuntirish

Bu to'rttasi performance, security va maintainabilityni belgilaydi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
