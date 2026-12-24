import Glitch from './Glitch'
import React, { useEffect, useRef, useState } from 'react'
import './frontend.css'

function Layers({t}) {
  const [joined,setJoined] = useState(false)
  return <button className="layers" aria-pressed={joined} onClick={()=>setJoined(!joined)}>
    <span className="stack" aria-hidden="true">
      {[0,1,2].map(i=><span className={'sheet sheet'+i} key={i}>
        <b>{['HTML','CSS','JS'][i]}</b>
        <span className="sheetBar"><i/><i/><i/></span>
        {i<2 ? <span className="sheetBody"><i/><i/><i/><i/><i/></span> :
          <svg viewBox="0 0 360 200" fill="none">
            <path d="M40 138 Q118 35 200 105 T323 54" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7"/>
            <circle cx="91" cy="94" r="23" stroke="currentColor" strokeWidth="2"/>
            <path className="pointer" d="M90 94l9 48 10-14 14 14 7-7-15-14 16-7Z" fill="white" stroke="currentColor" strokeWidth="2"/>
          </svg>}
      </span>)}
    </span>
    <span className="layerHint">{joined?t('Qatlamlarni ajrat','Разделить слои','Separate layers'):t('Qatlamlarni birlashtir','Соединить слои','Combine layers')} ↗</span>
  </button>
}

function Layout({t}) {
  const [width,setWidth] = useState(100)
  const preview = useRef(null)
  const [minimum,setMinimum] = useState(35)
  useEffect(()=>{
    const observer = new ResizeObserver(([entry])=>{
      // One 120px column plus the frame's padding and borders.
      setMinimum(Math.min(100,Math.ceil(14600 / entry.contentRect.width)))
    })
    observer.observe(preview.current)
    return ()=>observer.disconnect()
  },[])
  const size = Math.max(minimum,width)
  return <div className="feRow layoutLab">
    <div>
      <small>02 / CSS GRID</small>
      <h3>{t('Ekran toraysa-chi?','А если экран уже?','What if the screen shrinks?')}</h3>
      <p>{t('Maket enini o‘zgartir. Har bir blokka kamida 120 piksel kerak. Joy yetmasa, Grid keyingi blokni yangi qatorga o‘tkazadi.',
        'Меняй ширину макета. Каждому блоку нужно минимум 120 пикселей. Когда места мало, Grid переносит следующий блок на новую строку.',
        'Resize the layout. Each block needs at least 120 pixels. When space runs out, Grid moves the next block to a new row.')}</p>
      <label>{t('Maket eni','Ширина','Width')} · {size}%<input type="range" min={minimum} max="100" value={size} onChange={e=>setWidth(+e.target.value)}/></label>
      <code>grid-template-columns:<br/>repeat(auto-fit, minmax(120px, 1fr))</code>
    </div>
    <div ref={preview} className="gridPreview" aria-hidden="true">
      <div style={{width:size+'%'}}>
        <b>● ● ●</b>
        {[1,2,3,4,5,6].map(i=><span key={i}>0{i}</span>)}
      </div>
    </div>
  </div>
}

export default function Frontend({t,stage,setStage,likes,setLikes}) {
  const [radius,setRadius] = useState(16)
  const lessons = [
    t('HTML sahifadagi elementlarning vazifasini belgilaydi. Masalan, <button> tugmasini sichqoncha bilan ham, klaviaturada Enter orqali ham bosish mumkin. Endi CSS qo‘shib ko‘r.',
      'HTML задаёт назначение элементов. Например, <button> можно нажать мышью или клавишей Enter. Теперь добавь CSS.',
      'HTML gives elements meaning. For example, a <button> works with a mouse or the Enter key. Now add CSS.'),
    t('CSS tugmaning rangi, o‘lchami va shaklini belgilaydi. Burchaklarini yumaloqlab ko‘r. Hisoblagichni yoqish uchun JavaScript’ni tanla.',
      'CSS задаёт цвет, размер и форму кнопки. Попробуй скруглить углы. Чтобы включить счётчик, выбери JavaScript.',
      'CSS controls color, size and shape. Try rounding the corners. Select JavaScript to enable the counter.'),
    t('Yurakchani bos. Har bosganingda click hodisasi yuz beradi. Funksiya likes qiymatini bittaga oshiradi va tugmadagi sonni yangilaydi.',
      'Нажми на сердце. При каждом событии click функция увеличивает likes на единицу и обновляет число на кнопке.',
      'Click the heart. Each click triggers a function that adds one to likes and updates the number on the button.')
  ]
  const topics = [
    ['CSS · Flexbox & Grid',t('Menyudagi tugmalarni bir qatorga joylash uchun Flexbox qulay. Kartochkalarni bir necha qator va ustunga tekislash uchun yuqoridagi Grid misolini sinab ko‘r.',
      'Flexbox удобен для ряда кнопок в меню. Чтобы выровнять карточки по строкам и столбцам, попробуй пример с Grid выше.',
      'Flexbox works well for a row of menu buttons. To align cards across rows and columns, try the Grid example above.')],
    ['DOM',t('Brauzer HTML’dan elementlar daraxtini tuzadi. JavaScript querySelector bilan shu daraxtdan tugmani topadi. textContent orqali uning matnini o‘zgartirasan.',
      'Браузер строит дерево элементов из HTML. Метод querySelector находит в нём кнопку, а textContent позволяет изменить её текст.',
      'The browser builds a tree of elements from HTML. Use querySelector to find a button in the tree and textContent to change its text.')],
    ['React',t('Bir xil tugmani bir necha joyda ishlatish uchun uni komponentga ajrat. Yuqoridagi yurakcha hisobi useState’da saqlanadi. Hisob o‘zgarganda React ekrandagi sonni yangilaydi.',
      'Вынеси кнопку в компонент, чтобы использовать её в разных местах. Счётчик выше хранится в useState. При изменении значения React обновляет число на экране.',
      'Turn a button into a reusable component. The heart counter above uses useState. When its value changes, React updates the number on screen.')],
    [t('Klaviatura bilan boshqarish','Управление с клавиатуры','Keyboard navigation'),t('Sichqonchani chetga qo‘yib, Tab bilan tugmalar orasida yurib ko‘r. Fokus qaysi tugmada ekanini ko‘ra olasanmi? Shift + Tab bilan ortga qayt.',
      'Попробуй пройти по кнопкам клавишей Tab. Видно ли, какая кнопка в фокусе? Нажми Shift + Tab, чтобы вернуться.',
      'Use Tab to move between buttons. Can you see which one has focus? Use Shift + Tab to move back.')]
  ]
  return <section id="frontend">
    <div className="feRow feIntro">
      <div>
        <small>&lt;/&gt;　 HTML　 CSS　 JAVASCRIPT</small>
        <Glitch>Frontend</Glitch>
        <p>{t('Saytning sen ko‘radigan va boshqaradigan qismi. HTML sahifaga tuzilish beradi, CSS uni bezaydi, JavaScript esa harakatlaringga javob qaytaradi.',
          'Часть сайта, которую ты видишь и которой управляешь. HTML задаёт структуру, CSS отвечает за оформление, а JavaScript реагирует на твои действия.',
          'The part of a site you see and interact with. HTML gives it structure, CSS shapes its appearance, and JavaScript responds to your actions.')}</p>
      </div>
      <Layers t={t}/>
    </div>
    <div className="feRow builder">
      <div>
        <small>01 / {t('Amaliyot','Практика','Practice')}</small>
        <h3>{t('Bitta tugma, uch qatlam','Одна кнопка, три слоя','One button, three layers')}</h3>
        <div className="feSteps">{['HTML','+ CSS','+ JavaScript'].map((name,i)=><button key={name} aria-pressed={stage===i} onClick={()=>setStage(i)}>{name}</button>)}</div>
        <p key={stage}>{lessons[stage]}</p>
        <div className="pipeline" aria-hidden="true">
          {['<button>', 'border-radius', 'click()'].map((label,i)=><code key={label} className={i<=stage?'on':''}>{label}</code>)}
        </div>
        {stage===1 && <label>border-radius · {radius}px<input type="range" min="0" max="32" value={radius} onChange={e=>setRadius(+e.target.value)}/></label>}
      </div>
      <div className="console">
        <div className="tab">{['index.html','style.css','main.js'][stage]}</div>
        <pre key={stage}>{['<button>♥ 0</button>', 'button {\n  border-radius: '+radius+'px;\n  padding: 14px 30px;\n}', 'let likes = 0\nconst btn = document.querySelector("button")\nbtn.onclick = () => {\n  btn.textContent = "♥ " + ++likes\n}'][stage]}</pre>
        <div className="demo"><button className={stage?'cta':'plain'} style={stage?{borderRadius:radius}:undefined} disabled={stage<2} onClick={()=>setLikes(likes+1)}><span key={likes} className={likes ? 'beat' : ''}>♥</span> {stage===2?likes:0}</button></div>
      </div>
    </div>
    <Layout t={t}/>
    <div className="feRow deeper">
      <div><small>03 / {t('Keyingi qadam','Следующий шаг','Next step')}</small>
      <h3>{t('Yana nimani o‘rganish mumkin?','Что изучить дальше?','What comes next?')}</h3></div>
      <div>{topics.map(([title,body],i)=><details key={i} open={i===0}><summary>{title}</summary><p>{body}</p></details>)}</div>
    </div>
  </section>
}
