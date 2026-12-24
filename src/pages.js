export const languages = ['uz','ru','en']
const pages = {
  home: [
    ['Dasturlashni interaktiv o‘rganish','Kod orqali shakllar chiz, beshta dasturlash tilini solishtir va bilimlaringni 20 ta savolda sinab ko‘r.'],
    ['Интерактивное изучение программирования','Рисуй фигуры с помощью кода, сравни пять языков программирования и проверь себя в тесте из 20 вопросов.'],
    ['Learn programming interactively','Draw shapes with code, compare five programming languages and test your skills with 20 questions.']
  ],
  languages: [
    ['Dasturlash tillari va kod misollari','JavaScript, Python, Java, C++ va C# tillarida sikl, shart va hisoblash misollarini solishtir. Har bir til uchun kichik loyiha bor.'],
    ['Языки программирования и примеры кода','Сравни циклы, условия и вычисления в JavaScript, Python, Java, C++ и C#. Выбери небольшой проект для практики.'],
    ['Programming languages and code examples','Compare loops, conditions and calculations in JavaScript, Python, Java, C++ and C#. Try a small project in each language.']
  ],
  frontend: [
    ['Frontend asoslari','HTML, CSS va JavaScript bilan tugma yarat. CSS Grid maketi turli ekranlarga qanday moslashishini kuzat.'],
    ['Основы фронтенда','Собери кнопку с помощью HTML, CSS и JavaScript. Проверь, как сетка CSS Grid меняется при разной ширине экрана.'],
    ['Frontend fundamentals','Build a button with HTML, CSS and JavaScript. Adjust the width of a CSS Grid layout to see how responsive design works.']
  ],
  backend: [
    ['Backend va HTTP so‘rovlari','Node.js serveriga GET va POST so‘rovlarini yubor. JSON javoblarini tahlil qilib, HTTP 200 va 400 orasidagi farqni o‘rgan.'],
    ['Бэкенд и HTTP-запросы','Отправь запросы GET и POST на сервер Node.js. Изучи ответы JSON и разницу между кодами HTTP 200 и 400.'],
    ['Backend and HTTP requests','Send GET and POST requests to a Node.js server, inspect JSON responses and compare HTTP status codes 200 and 400.']
  ],
  stats: [
    ['Dasturlash statistikasi va diagrammalar','GitHub’dagi o‘sish, ikkilik qidiruv, RGB ranglar va kod uzunligini interaktiv diagrammalarda solishtir.'],
    ['Программирование в цифрах','Изучи рост языков на GitHub, двоичный поиск, цвета RGB и длину кода с помощью интерактивных диаграмм.'],
    ['Programming statistics and charts','Explore GitHub language growth, binary search, RGB colors and code length through interactive charts.']
  ],
  quiz: [
    ['Dasturlash testi — 20 savol','JavaScript, frontend, backend va algoritmlar bo‘yicha bilimingni tekshir. Har bir javob izohini o‘qi va xatolarni qayta ishla.'],
    ['Тест по программированию — 20 вопросов','Проверь знания JavaScript, фронтенда, бэкенда и алгоритмов. Изучи объяснения и повтори вопросы с ошибками.'],
    ['Programming quiz — 20 questions','Test your knowledge of JavaScript, frontend, backend and algorithms. Review explanations and retry missed questions.']
  ]
}
export const ids = Object.keys(pages)
export function pathFor(id,lang) {
  return (lang==='uz'?'':'/'+lang)+(id==='home'?'':'/'+id) || '/'
}
export const routes = languages.flatMap(lang=>ids.map(id=>({id,lang,path:pathFor(id,lang)})))

export function metadata({id,lang},origin) {
  const [heading,description] = pages[id][languages.indexOf(lang)]
  const title = heading+' | CodeSphere'
  const url = origin+pathFor(id,lang)
  const image = origin+'/preview.png'
  const links = [
    {rel:'canonical',href:url},
    ...[...languages,'x-default'].map(hreflang=>({
      rel:'alternate',hreflang,href:origin+pathFor(id,hreflang==='x-default'?'uz':hreflang)
    }))
  ]
  const meta = [
    {name:'description',content:description},
    {name:'twitter:card',content:'summary_large_image'},
    {name:'twitter:title',content:title},
    {name:'twitter:description',content:description},
    {name:'twitter:image',content:image},
    ...Object.entries({
      title,description,url,image,type:'website',site_name:'CodeSphere',
      locale:{uz:'uz_UZ',en:'en_US',ru:'ru_RU'}[lang],
      'image:width':'1200','image:height':'630','image:alt':'CodeSphere'
    }).map(([key,content])=>({property:'og:'+key,content}))
  ]
  return {title,heading,description,links,meta}
}
