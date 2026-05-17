# Vue.js Interview - Middle

> Middle daraja uchun nazariy, amaliy va debugging savollar.

---

### Savol 1: Composable nima?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Reusable reactive logic function.

### To'liq tushuntirish

`useFetch`, `useWindowWidth`, `useAuth` kabi composablelar state, computed, watcher va lifecycle logicni componentdan ajratadi.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 2: Pinia qachon kerak?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Shared domain state bir nechta component/route orasida ishlatilsa.

### To'liq tushuntirish

Local UI state componentda qoladi, global store faqat haqiqiy shared state uchun.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 3: Watcher va computed farqi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Computed derived value, watcher side effect.

### To'liq tushuntirish

Agar qiymat boshqa qiymatlardan hisoblanayotgan bo'lsa computed; API call/log/storage kabi side effect bo'lsa watcher.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

---

### Savol 4: Vue Router guard qachon ishlatiladi?

<details>
<summary><strong>Javob</strong></summary>

### Qisqa javob

Navigationdan oldin auth, role yoki precondition tekshirish uchun.

### To'liq tushuntirish

Guard redirect qaytarishi yoki navigationni to'xtatishi mumkin.

### Follow-up

- Real projectda buni qayerda ishlatgansiz?
- Qanday edge case chiqishi mumkin?
- Performance yoki security trade-off bormi?

</details>

## Yakuniy tayyorgarlik

- Har savolga 60 soniyada qisqa javob berib ko'ring.
- Keyin 3 daqiqalik deep-dive javob yozing.
- Kamida bitta kod misol bilan isbotlang.
