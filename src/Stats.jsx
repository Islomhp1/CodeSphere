import Glitch from './Glitch'
import React, { useState } from 'react'
import './stats.css'

const growth = [
  {name:'Luau', value:194, color:'var(--light)'},
  {name:'Typst', value:108, color:'var(--edge)'},
  {name:'TypeScript', value:66, color:'var(--split-a)'}
]
const number = n => n.toLocaleString('en-US').replaceAll(',', ' ')

function Growth({t}) {
  const [selected,select] = useState(0)
  const descriptions = [
    t('Roblox o‘yinlarida Luau ishlatiladi. GitHub’da bu tilda kod yozganlar soni bir yilda 194% dan ko‘proqqa oshdi.',
      'Luau используют в играх Roblox. За год число участников выросло более чем на 194%.',
      'Roblox games use Luau. Its contributor count grew by more than 194% in a year.'),
    t('Typst bilan ilmiy maqolalar va formulalarni sahifalash mumkin. Bir yilda hissa qo‘shganlar soni ikki baravardan ham ko‘proqqa oshdi.',
      'Typst используют для вёрстки статей и формул. Число участников за год выросло более чем вдвое.',
      'Typst is used to typeset papers and formulas. Its contributor count more than doubled in a year.'),
    t('TypeScript JavaScript kodiga turlarni tekshirish imkonini qo‘shadi. GitHub’da bir yil ichida bu tilda ishlaganlar soni bir milliondan ko‘proqqa oshdi.',
      'TypeScript добавляет проверку типов в JavaScript. За год число участников на GitHub выросло более чем на миллион.',
      'TypeScript adds type checking to JavaScript. Its GitHub contributor count grew by more than a million in a year.')
  ]
  const label = i => (i<2?'> ':'+')+growth[i].value+'%'
  return <div className="statRow growth">
    <div>
      <small>GITHUB　/　08.2024 — 08.2025</small>
      <Glitch>{t('Statistika','Статистика','Statistics')}</Glitch>
      <p>{t('GitHub’da shu tillarda kod yozganlar soni bir yilda qanchaga oshdi? Tilni tanlab, kuzat.',
        'Как выросло число участников на GitHub за год? Выбери язык и сравни показатели.',
        'How much did the number of GitHub contributors grow in a year? Select a language to compare.')}</p>
      <div className="growthKeys">{growth.map(({name,color},i)=>
        <button key={name} style={{'--tone':color}} aria-pressed={selected===i} onClick={()=>select(i)}>
          <i/>{name}<b>{label(i)}</b>
        </button>)}</div>
      <p key={selected} className="fact" aria-live="polite">{descriptions[selected]}</p>
      <a href="https://github.blog/ai-and-ml/llms/why-ai-is-pushing-developers-toward-typed-languages/" target="_blank" rel="noreferrer">GitHub · Octoverse 2025 ↗</a>
    </div>
    <svg className="rings" viewBox="0 0 440 415" aria-hidden="true">
      <circle cx="220" cy="212" r="203" stroke="var(--light)" strokeDasharray="1 5" strokeWidth="6" opacity=".4" fill="none"/>
      {growth.map(({name,value,color},i)=>
        <g key={name} transform="rotate(135 220 212)" fill="none" strokeWidth="16" strokeLinecap="round">
          <circle cx="220" cy="212" r={181-i*31} stroke="var(--line)" pathLength="200" strokeDasharray="150 200"/>
          <circle className="arc" cx="220" cy="212" r={181-i*31} stroke={color} pathLength="200"
            strokeDasharray={value*.75+' 200'} style={{color,opacity:selected===i?1:.62,animationDelay:i*.09+'s'}}/>
        </g>)}
      <g key={selected} fill={growth[selected].color} textAnchor="middle">
        <text x="220" y="213" fontSize="45" fontWeight="760">{label(selected)}</text>
        <text x="220" y="246" fontSize="21" fill="white">{growth[selected].name}</text>
      </g>
      <g textAnchor="middle" fill="#ccd5e6" fontSize="15">
        <text x="122" y="350">0%</text><text x="312" y="350">200%</text>
        <text x="220" y="384">{t('Yillik o‘sish','Рост за год','Annual growth')}</text>
      </g>
    </svg>
  </div>
}

function Search({t}) {
  const [power,setPower] = useState(20)
  const count = 2**power-1
  return <div className="statRow searchStat">
    <div>
      <small>01　/　O(n)　·　O(log n)</small>
      <h3>{t('Millionta son ichidan bittasini top','Найди число среди миллиона','Find one number in a million')}</h3>
      <p>{t('Sonlar tartiblangan. Chiziqli qidiruv ularni birma-bir tekshiradi. Ikkilik qidiruv o‘rtadan boshlaydi va har safar qolgan sonlarning yarmini chiqarib tashlaydi.',
        'Числа отсортированы. Линейный поиск проверяет их по очереди. Двоичный начинает с середины и на каждом шаге отбрасывает половину.',
        'The numbers are sorted. Linear search checks them one by one. Binary search starts in the middle and eliminates half at each step.')}</p>
      <label>{t('Sonlar miqdori','Количество чисел','List size')} · {number(count)}
        <input type="range" min="3" max="24" value={power} aria-valuetext={number(count)} onChange={e=>setPower(+e.target.value)}/>
      </label>
    </div>
    <div className="comparisons">
      <small>{t('Eng ko‘p tekshiruvlar soni','Максимум проверок','Worst-case checks')}</small>
      {[count,power].map((n,i)=><div key={i}>
        <span>{i?t('Ikkilik','Двоичный','Binary'):t('Chiziqli','Линейный','Linear')}</span>
        <strong>{number(n)}</strong>
        <div className="track"><i style={{width:n/count*100+'%'}}/></div>
      </div>)}
      <p>{t('Farq','Разница','Difference')} · {number(count-power)} {t('ta tekshiruv','проверок','checks')}</p>
      <div className="halves">
        <span>{t('Qolgan sonlar','Осталось чисел','Numbers left')}</span>
        <code>{[count,Math.floor(count/2),Math.floor(count/4),...(power>3?['…',1]:[]),0].map(v=>typeof v==='number'?number(v):v).join(' → ')}</code>
      </div>
    </div>
  </div>
}

function Colors({t}) {
  const [bits,setBits] = useState(8)
  const levels = 2**bits
  const quantize = v => Math.round(Math.round(v*(levels-1))*255/(levels-1))
  return <div className="statRow colorsStat">
    <div>
      <small>02　/　RGB</small>
      <h3>{t('Bir pikselda nechta rang bor?','Сколько цветов у пикселя?','How many colors can a pixel show?')}</h3>
      <p>{t('Qizil, yashil va ko‘k kanallarning har biriga bittadan bit qo‘shsang, ranglar soni 8 baravar oshadi. Bitlarni kamaytirib, ranglar orasidagi chegaralarni kuzat.',
        'Добавь по биту к красному, зелёному и синему каналам, и число цветов вырастет в 8 раз. Уменьши глубину и посмотри на границы оттенков.',
        'One extra bit in each red, green and blue channel multiplies the number of colors by eight. Lower the depth to see bands appear.')}</p>
      <label>{t('Har bir kanalda','На канал','Per channel')} · {bits} bit
        <input type="range" min="1" max="8" value={bits} onChange={e=>setBits(+e.target.value)}/>
      </label>
    </div>
    <div className="spectrum">
      <strong>{number(levels**3)}</strong>
      <code>{levels} × {levels} × {levels} RGB</code>
      <div className="strips" aria-hidden="true">{Array.from({length:96},(_,i)=>{
        const a = i/96*Math.PI*2
        const rgb = [0,1,2].map(j=>quantize(.5+.5*Math.cos(a-j*2*Math.PI/3)))
        return <i key={i} style={{backgroundColor:'rgb('+rgb.join(',')+')',height:58+32*Math.sin(a*2)+8*Math.cos(a*5)+'%'}}/>
      })}</div>
    </div>
  </div>
}

export default function Stats({t,snippet,names,sorted,setSorted}) {
  const [active,setActive] = useState(names[0])
  const length = name=>snippet(name).length
  const max = Math.max(...names.map(length))
  const order = sorted ? [...names].sort((a,b)=>length(a)-length(b)) : names
  return <section id="stats">
    <Growth t={t}/>
    <Search t={t}/>
    <Colors t={t}/>
    <div className="statRow lengths">
      <div>
        <small>03　/　CODESPHERE</small>
        <h3>{t('Bir salomga nechta belgi?','Сколько символов в приветствии?','How long is a hello?')}</h3>
        <p>{t('«Tillar» bo‘limidagi salomlashish misollarini solishtir. Bo‘sh joylar va tinish belgilari ham hisobga olingan. Qatorni tanlasang, kodini ko‘rasan.',
          'Сравни приветствия из раздела «Языки». Пробелы и знаки препинания тоже учитываются. Выбери строку, чтобы увидеть код.',
          'Compare greetings from Languages, including spaces and punctuation. Select a row to see the code.')}</p>
        <button aria-pressed={sorted} onClick={()=>setSorted(!sorted)}>{t('Qisqadan uzunga','По длине','Shortest first')} ↑</button>
      </div>
      <div>
        <div className="lengthChart">{order.map(name=>
          <button key={name} aria-pressed={name===active} style={{transform:'translateY('+order.indexOf(name)*100+'%)'}} onClick={()=>setActive(name)}>
            {name}<span className="track"><i style={{width:length(name)/max*100+'%'}}/></span>{length(name)}
          </button>)}</div>
        <code aria-live="polite">{snippet(active)}</code>
      </div>
    </div>
  </section>
}
