// Keep the question IDs in sync with the answer key in server.js.
export function questions(t) {
  const output = t('Natija qanday bo‘ladi?', 'Каким будет результат?', 'What is the result?')
  return [
    [0, output, 'typeof []', ['array','object','null'],
      t('Massiv ham obyekt. Massivni aniqlash uchun Array.isArray() ishlat.', 'Массив тоже объект. Для проверки используй Array.isArray().', 'Arrays are objects. Use Array.isArray() to identify an array.')],
    [0, output, '[1, 2, 3].length', ['3','2','4'],
      t('Oxirgi indeks 2, lekin massivda 3 ta element bor.', 'Последний индекс равен 2, а элементов три.', 'The last index is 2, but there are three elements.')],
    [0, output, '"2" + 3', ['5','"5"','"23"'],
      t('Birinchi qiymat matn. + sonni ham matnga aylantirib, ikkalasini birlashtiradi.', 'Первое значение — строка. Оператор + преобразует число в строку и склеивает их.', 'The first value is a string. The + operator converts the number to text and joins the strings.')],
    [0, output, '0.1 + 0.2 === 0.3', ['true','false','NaN'],
      t('Bu sonlar ikkilik tizimda taxminan saqlanadi. Yig‘indi 0.30000000000000004 chiqadi.', 'Двоичное представление этих чисел неточное. Сумма равна 0.30000000000000004.', 'Binary floating point approximates these numbers. Their sum is 0.30000000000000004.')],
    [0, output, '[1, 2, 3].map(x => x * 2)', ['[1, 2, 3, 1, 2, 3]','[6]','[2, 4, 6]'],
      t('map har bir elementga funksiyani qo‘llab, yangi massiv yaratadi.', 'map применяет функцию к каждому элементу и создаёт новый массив.', 'map applies the function to each item and builds a new array.')],

    [1,t('Qaysi element klaviaturadan ham bosiladigan tugma yaratadi?', 'Какой элемент создаёт кнопку с поддержкой клавиатуры?', 'Which element creates a keyboard-ready button?'),'', ['<button>','<div>','<span>'],
      t('Oddiy button fokus oladi. Uni Enter yoki probel bilan bosish mumkin.', 'Кнопка получает фокус и срабатывает по Enter или пробелу.', 'A native button receives focus and responds to Enter or Space.')],
    [1,t('Nechta ustun hosil bo‘ladi?', 'Сколько будет столбцов?', 'How many columns does this create?'),'display: grid;\ngrid-template-columns: repeat(3, 1fr);',['1','3','4'],
      t('repeat uch marta 1fr yozish o‘rnini bosadi.', 'repeat повторяет 1fr три раза.', 'repeat creates three tracks of 1fr each.')],
    [1,t('Qaysi xossa burchaklarni yumaloqlaydi?', 'Какое свойство скругляет углы?', 'Which property rounds the corners?'),'', ['padding','box-shadow','border-radius'],
      t('border-radius burchak radiusini belgilaydi. padding esa ichki bo‘shliq beradi.', 'border-radius задаёт радиус углов, а padding — внутренний отступ.', 'border-radius sets the corner radius. Padding adds space inside the element.')],
    [1,t('React komponentida hisoblagichni qaysi hook orqali saqlaysan?', 'Какой хук хранит счётчик в компоненте React?', 'Which React hook stores a counter and updates the UI?'),'', ['useState','useEffect','useContext'],
      t('useState qiymat va uni yangilovchi funksiyani beradi.', 'useState возвращает значение и функцию обновления.', 'useState returns a value and a function to update it.')],
    [1,t('Bu quti jami necha piksel kenglik egallaydi?', 'Какова полная ширина блока?', 'What is the total width of this box?'),'box-sizing: content-box;\nwidth: 100px;\npadding: 10px;\nborder: 0;', ['100px','110px','120px'],
      t('Chap va o‘ng tomonga 10 pikseldan qo‘shiladi. 100 + 10 + 10 = 120.', 'Слева и справа добавляется по 10 пикселей. 100 + 10 + 10 = 120.', 'Each side adds 10 pixels. 100 + 10 + 10 = 120.')],

    [2,t('CodeSphere serveridan salom olish uchun qaysi usul ishlatiladi?', 'Каким методом CodeSphere получает приветствие?', 'Which method fetches the CodeSphere greeting?'),'/api/hello',['DELETE','GET','PATCH'],
      t('GET serverdan ma’lumot so‘raydi.', 'GET запрашивает данные с сервера.', 'GET requests data from the server.')],
    [2,t('Testga javob yuborilganda qaysi usul ishlaydi?', 'Каким методом отправляется ответ на тест?', 'Which method submits your answer?'),'/api/quiz',['POST','GET','HEAD'],
      t('Brauzer savol va javob raqamlarini POST so‘rovining tanasida yuboradi.', 'Браузер отправляет номера вопроса и ответа в теле POST-запроса.', 'The browser sends question and answer indices in the POST body.')],
    [2,t('CodeSphere testiga answer maydonisiz so‘rov keldi. Qaysi kod qaytadi?', 'В запросе к тесту нет поля answer. Какой код вернёт CodeSphere?', 'The quiz request lacks the answer field. Which status does CodeSphere return?'),'POST /api/quiz\n{"question": 1}', ['200','404','400'],
      t('Majburiy maydon yetishmasa, server 400 Bad Request qaytaradi.', 'Без обязательного поля сервер возвращает 400 Bad Request.', 'A missing required field triggers 400 Bad Request.')],
    [2,t('Server javobni tekshirdi. Test javobi to‘g‘rimi?', 'Сервер проверил ответ. Он верный?', 'The server checked the answer. Was it correct?'),'HTTP 200\n{"correct": false}', [t('Ha','Да','Yes'),t('Yo‘q','Нет','No'),'404'],
      t('200 tekshiruv bajarilganini bildiradi. Test natijasi correct maydonida.', '200 означает успешную проверку. Результат находится в поле correct.', '200 means the check succeeded. The correct field holds the verdict.')],
    [2,t('Qaysi biri to‘g‘ri JSON?', 'Где корректный JSON?', 'Which is valid JSON?'),'', ['{"ok": true}',"{'ok': true}",'{ok: true}'],
      t('JSON obyektida kalit qo‘shtirnoq ichida yoziladi.', 'В JSON ключи заключают в двойные кавычки.', 'JSON object keys require double quotes.')],

    [3,t('8 bit nechta turli qiymatni ifodalaydi?', 'Сколько значений можно представить 8 битами?', 'How many distinct values fit in 8 bits?'),'', ['8','255','256'],
      t('2⁸ = 256. Noldan boshlasang, oxirgi qiymat 255.', '2⁸ = 256. При отсчёте от нуля последнее число — 255.', '2⁸ = 256. Starting at zero, the last value is 255.')],
    [3,t('15 ta tartiblangan sondan bittasini ikkilik qidiruv bilan topishga ko‘pi bilan nechta tekshiruv kerak?', 'Сколько проверок максимум нужно двоичному поиску среди 15 отсортированных чисел?', 'How many checks at most does binary search need for 15 sorted numbers?'),'', ['3','4','15'],
      t('Har tekshiruvdan keyin qidiruv sohasi kichrayadi. 15 → 7 → 3 → 1 → 0.', 'Область поиска сужается после каждой проверки. 15 → 7 → 3 → 1 → 0.', 'Each check narrows the search. 15 → 7 → 3 → 1 → 0.')],
    [3,t('Har bir RGB kanaliga bittadan bit qo‘shilsa, ranglar soni necha baravar oshadi?', 'Во сколько раз вырастет число цветов при добавлении бита в каждый канал RGB?', 'How much does adding one bit to each RGB channel multiply the color count?'),'', ['×8','×3','×2'],
      t('Uchala kanalning imkoniyati ikki baravarga oshadi. 2 × 2 × 2 = 8.', 'Число уровней каждого канала удваивается. 2 × 2 × 2 = 8.', 'Each channel doubles its levels. 2 × 2 × 2 = 8.')],
    [3,t('Yulduzcha necha marta chiqadi?', 'Сколько раз появится звёздочка?', 'How many stars will be printed?'),'for (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 4; j++) {\n    console.log("*")\n  }\n}', ['7','9','12'],
      t('Tashqi sikl 3 marta, har safar ichki sikl 4 marta ishlaydi.', 'На каждой из трёх итераций внутренний цикл выполняется четыре раза.', 'Each of the three outer iterations runs the inner loop four times.')],
    [3,t('Bu ikkilik son o‘nlik tizimda nechaga teng?', 'Чему равно это двоичное число в десятичной системе?', 'What is this binary number in decimal?'),'101010₂',['21','42','84'],
      t('Birlar 32, 8 va 2 xonalarida turibdi. Yig‘indi 42.', 'Единицы стоят в разрядах 32, 8 и 2. Сумма равна 42.', 'The set bits represent 32, 8 and 2. They add up to 42.')]
  ]
}
