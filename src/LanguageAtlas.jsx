import Glitch from './Glitch'
import React, { useState } from 'react'
import './atlas.css'

function profiles(t) {
  return {
    JavaScript: {
      symbol:'JS', ext:'js', tools:['React','Node.js','Express'],
      intro:t('Tugmani bosganingda menyu ochiladi, savatdagi narx yangilanadi. Brauzerda buni JavaScript boshqaradi. Node.js bilan shu tilda server ham yoza olasan.',
        'JavaScript открывает меню по клику и пересчитывает сумму в корзине. С Node.js на нём можно написать и сервер.',
        'JavaScript opens menus on click and updates your cart total in the browser. With Node.js, you can write the server in the same language.'),
      project:t('Xarajatlar kundaligi','Дневник расходов','Expense tracker'),
      steps:t(['Summa va xarajat turini kiritish uchun forma yarat.','Xarajatlarni massivga yig‘ib, jami summani hisobla.','Sahifa yangilanganda ro‘yxat saqlanishi uchun localStorage ishlat.'],
        ['Сделай форму для суммы и категории.','Собери расходы в массив и посчитай итог.','Сохрани список в localStorage, чтобы он не пропадал после перезагрузки.'],
        ['Build a form for the amount and category.','Store expenses in an array and calculate the total.','Save the list in localStorage so it survives a reload.']),
      variable:'const', print:'console.log', loop:'let'
    },
    Python: {
      symbol:'Py', ext:'py', tools:['Django','pandas','FastAPI'],
      intro:t('Bir papkadagi yuzlab faylni qayta nomlash uchun Python skripti yetadi. Python bilan jadvallarni tahlil qilish, bot yaratish va saytning server qismini yozish ham mumkin.',
        'Скрипт на Python может переименовать сотни файлов в папке. На нём также анализируют таблицы, создают ботов и пишут серверную часть сайтов.',
        'A Python script can rename hundreds of files in a folder. You can also use Python to analyze spreadsheets, build bots and write web services.'),
      project:t('Matn tahlilchisi','Анализатор текста','Text analyzer'),
      steps:t(['Matnni fayldan o‘qi.','lower() va split() bilan so‘zlarni ajrat.','Counter yordamida eng ko‘p uchragan beshta so‘zni chiqar.'],
        ['Прочитай текст из файла.','Разбей текст на слова с помощью lower() и split().','Найди пять самых частых слов через Counter.'],
        ['Read a text file.','Use lower() and split() to separate words.','Find the five most frequent words with Counter.']),
      print:'print'
    },
    Java: {
      symbol:'Java', ext:'java', tools:['Spring Boot','Maven','JUnit'],
      intro:t('Java katta dasturni sinflarga ajratib yozishga yordam beradi. Masalan, onlayn do‘konda mahsulot, savat va buyurtma uchun alohida sinf yaratishing mumkin.',
        'В Java программу удобно разделить на классы. Например, в интернет-магазине можно создать отдельные классы для товара, корзины и заказа.',
        'Java lets you organize a large program into classes. An online store might have separate classes for products, carts and orders.'),
      project:t('Elektron kutubxona','Электронная библиотека','Digital library'),
      steps:t(['Kitob nomi va muallifini Book sinfida saqla.','Kitoblarni ArrayList ga joyla.','Nom bo‘yicha qidiradigan metod yoz.'],
        ['Опиши название и автора в классе Book.','Добавь книги в ArrayList.','Напиши метод поиска по названию.'],
        ['Create a Book class with a title and author.','Add books to an ArrayList.','Write a method to search by title.']),
      variable:'int', print:'System.out.println', loop:'int'
    },
    'C++': {
      symbol:'C++', ext:'cpp', tools:['Qt','CMake','Unreal Engine'],
      intro:t('O‘yinda har bir kadr uchun vaqt cheklangan. C++ xotira va hisoblash jarayonini aniq boshqarish imkonini beradi. Shu sababli uni o‘yin dvigatellari va grafik dasturlarda uchratasan.',
        'В игре на отрисовку кадра мало времени. C++ даёт контроль над памятью и вычислениями, поэтому его используют в игровых движках и графических программах.',
        'A game has little time to draw each frame. C++ gives you control over memory and computation, making it useful for game engines and graphics software.'),
      project:t('Sonni top','Угадай число','Guess the number'),
      steps:t(['1 dan 100 gacha tasodifiy son tanla.','Taxminni std::cin bilan o‘qi.','Son topilguncha kattaroq yoki kichikroq son kiritishni so‘ra.'],
        ['Выбери случайное число от 1 до 100.','Прочитай ответ через std::cin.','Подсказывай «больше» или «меньше» до верного ответа.'],
        ['Pick a random number from 1 to 100.','Read a guess with std::cin.','Give higher or lower hints until the player guesses correctly.']),
      variable:'int', loop:'int'
    },
    'C#': {
      symbol:'C#', ext:'cs', tools:['.NET','Unity','ASP.NET Core'],
      intro:t('C# bilan Unity’da qahramon harakatini boshqarasan. Shu tilning o‘zida .NET yordamida kompyuter ilovasi yoki o‘yin natijalarini saqlaydigan API ham yozishing mumkin.',
        'На C# можно управлять движением героя в Unity. С .NET на том же языке можно создать приложение или API для хранения игровых результатов.',
        'Use C# to control a character in Unity. With .NET, you can also build a desktop app or an API that stores game scores.'),
      project:t('O‘yin reytingi','Таблица рекордов','Leaderboard'),
      steps:t(['Har bir o‘yinchi nomi va ballini saqla.','OrderByDescending bilan ballarni tartibla.','Take(5) yordamida birinchi besh o‘yinchini ko‘rsat.'],
        ['Сохрани имя и счёт каждого игрока.','Отсортируй по убыванию через OrderByDescending.','Покажи первую пятёрку с помощью Take(5).'],
        ['Store each player’s name and score.','Sort scores with OrderByDescending.','Show the top five with Take(5).']),
      variable:'int', print:'Console.WriteLine', loop:'int'
    }
  }
}

function Toolkit({profile,t}) {
  const [selected,setSelected] = useState(0)
  const uses = {
    React:t('Savatdagi mahsulot soni o‘zgarsa, React ekrandagi summani yangilaydi.','При изменении количества товаров React обновляет сумму в корзине.','React updates the cart total when you change the quantity.'),
    'Node.js':t('Node.js JavaScript kodini brauzerdan tashqarida ham ishlatadi. CodeSphere serveri bunga misol.','Node.js запускает JavaScript вне браузера. Так работает сервер CodeSphere.','Node.js runs JavaScript outside the browser, just like the CodeSphere server.'),
    Express:t('CodeSphere’da Express test javobini /api/quiz manzilida qabul qiladi.','В CodeSphere Express принимает ответы по адресу /api/quiz.','Express handles your CodeSphere quiz answers at /api/quiz.'),
    Django:t('Kitoblar katalogiga admin panel qo‘shib, yangi kitoblarni brauzerdan kirit.','Добавь в каталог панель администратора, чтобы вносить книги из браузера.','Add an admin panel to manage a book catalog from your browser.'),
    pandas:t('Bir oylik xarajatlar jadvalini turkumlarga ajratib, har birining summasini hisobla.','Сгруппируй расходы за месяц и подсчитай сумму каждой категории.','Group monthly expenses and calculate a total for each category.'),
    FastAPI:t('Shahar nomini qabul qilib, ob-havoni JSON shaklida qaytaradigan xizmat yoz.','Создай сервис, который принимает название города и возвращает погоду в JSON.','Build a service that takes a city name and returns weather data as JSON.'),
    'Spring Boot':t('Kutubxonadagi kitoblarni nomi bilan qidiradigan API yarat.','Создай API для поиска книг по названию.','Build an API to search a library by book title.'),
    Maven:t('Java loyihangga kerakli kutubxonalarni pom.xml faylida ko‘rsat. Maven ularni yuklab, loyihani yig‘adi.','Укажи библиотеки в pom.xml. Maven загрузит их и соберёт проект.','List libraries in pom.xml. Maven downloads them and builds your project.'),
    JUnit:t('Kitob topilmaganda qidiruv bo‘sh ro‘yxat qaytarishini test bilan tekshir.','Напиши тест на пустой список, если книга не найдена.','Test that a search with no matching books returns an empty list.'),
    Qt:t('Son topish o‘yiniga oyna, kiritish maydoni va tugma qo‘sh.','Добавь в игру окно, поле ввода и кнопку.','Give a guessing game a window, an input field and a button.'),
    CMake:t('Bir nechta C++ faylidan bitta dastur yig‘ish qoidalarini CMakeLists.txt fayliga yoz.','Опиши в CMakeLists.txt сборку программы из нескольких файлов C++.','Describe how to build one program from multiple C++ files in CMakeLists.txt.'),
    'Unreal Engine':t('3D sahnada qahramon tangaga tegsa, uning balini oshir.','Добавь очко, когда герой касается монеты в 3D-сцене.','Add a point when a character touches a coin in a 3D scene.'),
    '.NET':t('C# da o‘yin natijalarini fayldan o‘qiydigan konsol dasturi yoz.','Создай консольное приложение на C# для чтения результатов из файла.','Write a C# console app that reads game scores from a file.'),
    Unity:t('Probelni bosganingda qahramonni sakratadigan C# skriptini yoz.','Напиши скрипт на C#, чтобы герой прыгал при нажатии пробела.','Write a C# script that makes a character jump when you press Space.'),
    'ASP.NET Core':t('Eng ko‘p ball to‘plagan besh o‘yinchini qaytaradigan API yarat.','Создай API, который возвращает пятёрку лучших игроков.','Build an API that returns the five highest-scoring players.')
  }
  return <>
    <div className="tools">{profile.tools.map((tool,i)=>
      <button key={tool} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{tool}</button>)}</div>
    <p className="toolUse" key={selected} aria-live="polite">{uses[profile.tools[selected]]}</p>
  </>
}

function Emblem({profile}) {
  return <svg className="emblem" viewBox="0 0 480 370" aria-hidden="true">
    <defs>
      <linearGradient id="rim" x2="1" y2="1">
        <stop stopColor="var(--light)"/><stop offset=".55" stopColor="var(--blue)"/><stop offset="1" stopColor="var(--edge)"/>
      </linearGradient>
      <linearGradient id="glass" x2=".6" y2="1">
        <stop stopColor="var(--blue)" stopOpacity=".46"/><stop offset=".5" stopColor="var(--space)"/><stop offset="1" stopColor="var(--edge)" stopOpacity=".35"/>
      </linearGradient>
      <path id="hex" d="M240 56 352 120 352 250 240 314 128 250 128 120Z"/>
    </defs>
    <g fill="none" stroke="url(#rim)">
      <circle cx="240" cy="185" r="166" strokeDasharray="1 6" strokeWidth="3" className="dial"/>
      <circle cx="240" cy="185" r="152" opacity=".26"/>
      {[-24,24].map(a=><g key={a} transform={'rotate('+a+' 240 185)'}>
        <ellipse cx="240" cy="185" rx="235" ry="79" opacity=".6"/>
        <circle cx="475" cy="185" r="5" fill="var(--light)"/>
        <circle cx="5" cy="185" r="5" fill="var(--edge)"/>
      </g>)}
    </g>
    <g className="crystal" stroke="url(#rim)">
      {[18,12,6,0].map(y=><use key={y} href="#hex" y={y-9} fill={y?'var(--space)':'url(#glass)'} strokeWidth={y?1:3}/>)}
      <use href="#hex" transform="translate(24 10) scale(.9)" fill="none" opacity=".4"/>
      <text x="240" y="183" stroke="none" fill="url(#rim)" fontSize={profile.symbol.length>2?68:104}>{profile.symbol}</text>
    </g>
  </svg>
}

function sample(profile, mode, n, snippet, parity) {
  if (!mode) return snippet
  if (mode===3) {
    const [even,odd] = parity.map(word=>JSON.stringify(word))
    if (!profile.loop) return 'n = '+n+'\nif n % 2 == 0:\n    print('+even+')\nelse:\n    print('+odd+')'
    const write = word => profile.print ? profile.print+'('+word+');' : 'std::cout << '+word+';'
    return profile.variable+' n = '+n+';\nif (n % 2 == 0) {\n  '+write(even)+'\n} else {\n  '+write(odd)+'\n}'
  }
  const value = mode===1 ? 'n * n' : 'i'
  const print = profile.print ? profile.print+'('+value+')' : 'std::cout << '+value+" << '\\n'"
  if (!profile.loop) return mode===1 ? 'n = '+n+'\n'+print : 'for i in range(1, '+(n+1)+'):\n    '+print
  if (mode===1) return profile.variable+' n = '+n+';\n'+print+';'
  return 'for ('+profile.loop+' i = 1; i <= '+n+'; i++) {\n  '+print+';\n}'
}

function Listing({source}) {
  return <pre>{source.split('\n').map((line,index)=>
    <code key={index} style={{animationDelay:index*90+'ms'}}>
      {line.split(/("[^"]*"|\b(?:const|int|let|for|in|range|if|else)\b|\b\d+\b)/g).map((part,i)=>{
        if (i%2===0) return part
        if (/^\d/.test(part)) return <mark key={i}>{part}</mark>
        return <span key={i} className={part.startsWith('"')?'literal':'keyword'}>{part}</span>
      })}
    </code>
  )}</pre>
}

export default function LanguageAtlas({t, code, setCode, greeting, snippet}) {
  const all = profiles(t)
  const profile = all[code]
  const [mode,setMode] = useState(0)
  const [n,setN] = useState(5)
  const parity = [t('Juft','Чётное','Even'),t('Toq','Нечётное','Odd')]
  const output = [greeting,n*n,Array.from({length:n},(_,i)=>i+1).join('\n'),parity[n%2]][mode]
  const lessons = [t('Salomlashish','Приветствие','Greeting'),t('Sonning kvadrati','Квадрат числа','Square'),t('Sikl','Цикл','Loop'),t('Juft yoki toq','Чётность','Even or odd')]
  return <section id="languages">
    <div className="choices">{Object.keys(all).map(name=>
      <button key={name} aria-pressed={code===name} onClick={()=>setCode(name)}>{name}</button>)}</div>
    <div className="profile" key={code}>
      <div>
        <small>0{Object.keys(all).indexOf(code)+1} / 05　 {t('Dasturlash tillari','Языки программирования','Programming languages')}</small>
        <Glitch>{code}</Glitch>
        <p>{profile.intro}</p>
        <Toolkit profile={profile} t={t}/>
      </div>
      <Emblem profile={profile}/>
    </div>
    <div className="lab">
      <div>
        <small>01　/　{t('Amaliyot','Практика','Practice')}</small>
        <h3>{t('Kod qanday ishlaydi?','Как работает код?','How does it work?')}</h3>
        <div>{lessons.map((label,i)=><button key={i} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}</div>
        <p>{[
          t('Qo‘shtirnoq ichidagi matn konsolda chiqadi. Boshqa tilni tanlab, yozilishini solishtir.','Текст в кавычках появится в консоли. Выбери другой язык и сравни синтаксис.','The text in quotes appears in the console. Switch languages to compare syntax.'),
          t('Sonni o‘ziga ko‘paytiramiz. Qiymatni o‘zgartirib ko‘r.','Умножаем число на само себя. Измени его значение.','Multiply the number by itself. Try changing its value.'),
          t('Sikl 1 dan boshlab har bir sonni alohida qatorga chiqaradi. Oxirgi sonni tanla.','Цикл выводит числа от 1 по одному в строке. Выбери последнее число.','The loop prints one number per line starting at 1. Choose where it stops.'),
          t('n % 2 sonni ikkiga bo‘lgandagi qoldiqni beradi. Qoldiq 0 bo‘lsa, son juft. Aks holda else qismi ishlaydi.','n % 2 даёт остаток от деления на два. Если он равен нулю, число чётное. Иначе выполняется ветка else.','n % 2 gives the remainder after division by two. Zero means the number is even. Otherwise, the else branch runs.')
        ][mode]}</p>
        {mode!==0 && <label>n = {n}<input type="range" min="1" max="9" value={n} onChange={e=>setN(Number(e.target.value))}/></label>}
        {mode!==0 && <div className={'numberDots mode'+mode} style={{'--n':n}} aria-hidden="true">
          {Array.from({length:mode===1?n*n:n},(_,i)=><i key={i}>{mode===2?i+1:''}</i>)}
        </div>}
      </div>
      <div className="console">
        <div className="tab">main.{profile.ext}</div>
        <Listing key={code+mode+greeting} source={sample(profile,mode,n,snippet,parity)}/>
        <output><small>{t('Natija','Результат','Output')}</small>{output}</output>
      </div>
    </div>
    <div className="project">
      <div><small>02　/　{t('Mustaqil loyiha','Свой проект','Build it yourself')}</small>
      <h3>{profile.project}</h3></div>
      <ol>{profile.steps.map(step=><li key={step}>{step}</li>)}</ol>
    </div>
  </section>
}
