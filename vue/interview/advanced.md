# Vue.js Interview - Advanced

> Advanced daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: Vue reactivity qanday ishlaydi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Read dependency track qiladi, write effectlarni trigger qiladi.

### To'liq tushuntirish

Ref getter/setter, reactive Proxy orqali dependency graph quriladi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: Hydration mismatch nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Server HTML va client render natijasi mos kelmasligi.

### To'liq tushuntirish

Random value, time, browser-only data yoki conditional render mismatch sabab bo'lishi mumkin.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: Async component performancega qanday yordam beradi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Kam ishlatiladigan componentni alohida chunk qilib kech yuklaydi.

### To'liq tushuntirish

Route-level split initial bundle hajmini kamaytiradi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: Vue architectureda composable va store chegarasi qanday?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Composable behavior/side effect, store shared domain state.

### To'liq tushuntirish

Chegara aniq bo'lsa test va refactor oson bo'ladi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
