# Vue.js Interview - Intern

> Intern daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: SFC nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Template, script va style bitta `.vue` faylda jamlangan component format.

### To'liq tushuntirish

SFC component logic, markup va scoped style chegarasini aniq qiladi va build tool orqali compile bo'ladi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: `ref` va `reactive` farqi nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

`ref` qiymatni `.value` bilan o'raydi, `reactive` objectni Proxy qiladi.

### To'liq tushuntirish

Template ichida ref unwrap bo'ladi, scriptda esa `.value` kerak.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: `v-if` va `v-show` farqi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

`v-if` mount/unmount qiladi, `v-show` CSS display bilan yashiradi.

### To'liq tushuntirish

Tez-tez toggle bo'lsa `v-show`, shart kam o'zgarsa `v-if` mos bo'lishi mumkin.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: Propsni child mutate qilsa bo'ladimi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Yo'q, event emit qilib parent state yangilaydi.

### To'liq tushuntirish

One-way data flow debuggingni osonlashtiradi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
