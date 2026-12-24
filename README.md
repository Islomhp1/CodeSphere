# CodeSphere

**Muallif — [Islombek (@Islomhp1)](https://github.com/Islomhp1)**

**Dasturlashni o‘zbek, rus va ingliz tillarida o‘rganish uchun interaktiv sayt.** Koddagi qiymatni o‘zgartirib natijani kuzatish, haqiqiy serverga so‘rov yuborish va 20 ta savol bilan bilimni sinash mumkin.

![CodeSphere bosh sahifasi va kod belgilaridan tuzilgan Yer shari](public/preview.png)

## Sayt bo‘ylab

| Bo‘lim | Nima qilish mumkin? |
| --- | --- |
| Asosiy | Globusni aylantirish va sahifani pastga siljitib, nuqtalardan spiral, to‘lqin, halqa, yurak va gul hosil qilish |
| Tillar | Beshta tilda bir xil vazifani solishtirish, sikl va shartlarni shakllar orqali kuzatish, 15 ta vositaning amaliy misollarini ko‘rish |
| Frontend | HTML, CSS va JavaScript bilan tugma yasash, CSS Grid maketini turli kengliklarda sinash |
| Backend | Node.js serveriga GET va POST so‘rovlari yuborish, 200 va 400 javoblarini taqqoslash |
| Statistika | GitHub’dagi o‘sish, qidiruv algoritmlari, RGB ranglar va kod uzunligini diagrammalarda ko‘rish |
| Test | Xarita orqali 20 ta savolni kuzatish, javoblarni misollarda tahlil qilish, mavzuni takrorlash va xatolarni qayta ishlash |

Tillar bo‘limida tayyor misollarning natijasini React hisoblaydi. Backend va Test bo‘limlari Express serveriga haqiqiy HTTP so‘rovlari yuboradi. Test natijasi joriy sahifa ochiq turganida saqlanadi. Sahifani yangilasangiz, test boshidan boshlanadi.

## Mahalliy ishga tushirish

Node.js 24 va npm tavsiya etiladi. Terminalni `package.json` joylashgan papkada oching.

```sh
npm ci
npm run dev
```

[Bosh sahifa](http://127.0.0.1:5173/) · [Русский](http://127.0.0.1:5173/ru) · [English](http://127.0.0.1:5173/en)

Bitta buyruq React interfeysi va Express serverini ishga tushiradi. Ma’lumotlar bazasi yoki API kaliti talab qilinmaydi.

## Production va testlar

Avval mahalliy serverni `Ctrl+C` bilan to‘xtating yoki boshqa `PORT` tanlang.

```sh
npm run build
npm test
npm start
```

`npm test` tayyor `dist/` papkasidan foydalanadi. Alohida vaqtinchalik portda 18 ta sahifa, SEO teglari, sitemap, ikonka fayllari va API javoblarini tekshiradi.

## Render orqali joylash

1. Loyiha fayllarini GitHub repozitori ildiziga joylang. `package.json` va [render.yaml](render.yaml) yonma-yon turishi kerak.
2. Render’da **New → Blueprint** orqali repozitorini ulang. [Blueprint qo‘llanmasi](https://render.com/docs/infrastructure-as-code)
3. Sozlamalarni tekshiring. Build uchun `npm ci && npm run build`, ishga tushirish uchun `npm start`, holatni tekshirish uchun `/api/hello` ishlatiladi.
4. Deploy tugagach, saytdagi `/en/quiz` sahifasini yangilang. `/robots.txt` va `/sitemap.xml` ichidagi domenni tekshiring. Backend bo‘limidan so‘rov yuboring.

| Muhit o‘zgaruvchisi | Vazifasi |
| --- | --- |
| `PORT` | Server porti. Standart qiymat `5173`. Hosting bergan qiymat avtomatik ishlatiladi. |
| `SITE_URL` | Shaxsiy domen yoki boshqa hosting uchun saytning to‘liq asosiy HTTPS manzili. Oxiriga bo‘lim nomini yozmang. |
| `RENDER_EXTERNAL_URL` | `SITE_URL` berilmasa, Render taqdim etgan manzil ishlatiladi. |

Ikkala domen o‘zgaruvchisi ham bo‘sh bo‘lsa, server mahalliy manzilni ishlatadi. Boshqa hostingda `SITE_URL` ni albatta belgilang. Domenni almashtirgach, serverni qayta ishga tushiring.

Faqat `dist/` papkasini statik hostingga yuklash API va sahifalarning serverda tayyorlanadigan SEO teglarini ishlatish uchun yetarli emas.

## Kod qanday tuzilgan?

- [src/main.jsx](src/main.jsx) — React interfeysi, navigatsiya, til va rang tanlash.
- [src/pages.js](src/pages.js) — sahifa manzillari hamda uch tildagi sarlavha va tavsiflar. O‘zbekcha manzillar `/` dan, ruscha va inglizcha manzillar `/ru` va `/en` dan boshlanadi.
- [src/Globe.jsx](src/Globe.jsx) va [src/CodeMotion.jsx](src/CodeMotion.jsx) — Canvas, Three.js matematikasi va geografik ma’lumotlar bilan chizilgan animatsiyalar.
- [src/questions.js](src/questions.js) — test savollari va izohlar. Savollar tartibi o‘zgarsa, [server.js](server.js) ichidagi javoblar kalitini ham moslang.
- [server.js](server.js) — Express API, sahifa metama’lumotlari, sitemap va production fayllari.

### API

| So‘rov | Natija |
| --- | --- |
| `GET /api/hello` | Serverdan JSON shaklida salomlashish xabari keladi. |
| `POST /api/quiz` | Masalan, `{"question":1,"answer":0}` uchun `{"correct":true,"solution":0}` qaytadi. |

Savol va javob raqamlari noldan boshlanadi. Noto‘liq yoki chegaradan tashqaridagi qiymatlar HTTP 400 qaytaradi. Javoblar kaliti o‘quv maqsadida ochiq.

## Manbalar

- [GitHub Octoverse 2025](https://github.blog/ai-and-ml/llms/why-ai-is-pushing-developers-toward-typed-languages/) — dasturlash tillarining yillik o‘sishi.
- [World Atlas](https://github.com/topojson/world-atlas) — globus uchun quruqlik xaritasi.
- [Inter](https://rsms.me/inter/) — interfeys shrifti.
