import Glitch from './Glitch'
import React, { useEffect, useRef, useState } from 'react'
import './backend.css'

const requests = [
  {method:'GET', path:'/api/hello'},
  {method:'POST', path:'/api/quiz', body:{question:1,answer:0}},
  {method:'POST', path:'/api/quiz', body:{question:1}}
]

function Network({t,phase,request,result}) {
  return <svg className="network" viewBox="0 0 600 340" aria-hidden="true">
    <defs>
      <linearGradient id="case" x2="1" y2="1">
        <stop stopColor="var(--blue)" stopOpacity=".45"/><stop offset=".5" stopColor="var(--space)"/><stop offset="1" stopColor="var(--edge)" stopOpacity=".3"/>
      </linearGradient>
      <linearGradient id="wire"><stop stopColor="var(--light)"/><stop offset="1" stopColor="var(--edge)"/></linearGradient>
      <path id="outbound" d="M180 140 H210 Q230 140 242 120 L255 98 Q267 78 287 78 H340 Q360 78 375 98 L388 120 Q400 140 420 140 H450"/>
      <path id="inbound" d="M450 200 H420 Q400 200 388 220 L375 242 Q360 262 340 262 H287 Q267 262 255 242 L242 220 Q230 200 210 200 H180"/>
    </defs>
    <g stroke="url(#wire)" fill="none" strokeWidth="2">
      <use href="#outbound"/><use href="#inbound"/>
      <path d="M300 69l12 9-12 9M320 253l-12 9 12 9" strokeWidth="3"/>
    </g>
    {phase==='out' && <use className="signal" href="#outbound"/>}
    {phase==='back' && <use className="signal" href="#inbound"/>}
    <g className={phase==='done'?'lit':''}>
      <rect x="14" y="99" width="171" height="134" rx="15" fill="url(#case)" stroke="var(--light)" strokeWidth="2"/>
      <path d="M14 129H185M52 220H145" stroke="var(--light)" opacity=".5"/>
      {[32,45,58].map(x=><circle key={x} cx={x} cy="115" r="3.5" fill="var(--light)"/>)}
      <text x="99" y="189" className="screen">{phase==='done'?result.status:'</>'}</text>
    </g>
    <g className={phase==='server'?'lit':''}>
      {[0,1,2].map(i=><g key={i} transform={'translate(440 '+(66+i*63)+')'}>
        <path d="M0 24L36 2Q39 0 45 0H149L117 24Z" fill="url(#case)" stroke="var(--edge)"/>
        <path d="M117 24L149 0V46L117 70Z" fill="var(--space)" stroke="var(--edge)"/>
        <rect y="23" width="118" height="48" rx="7" fill="url(#case)" stroke="var(--edge)" strokeWidth="2"/>
        <circle className="led" style={{animationDelay:-i*.7+'s'}} cx="19" cy="47" r="5" fill="var(--light)"/>
        <path d="M48 40H99M48 48H99M48 56H99" stroke="var(--edge)" strokeWidth="3"/>
      </g>)}
    </g>
    <text x="99" y="317">{t('Brauzer','Браузер','Browser')}</text>
    <text x="510" y="317">Node.js</text>
    <text x="310" y="52">{request.method}</text>
    <text x="310" y="300">{result? 'HTTP '+result.status : t('Javob','Ответ','Response')}</text>
    <text x="310" y="180" className="apiLabel">API</text>
  </svg>
}

export default function Backend({t}) {
  const [index,setIndex] = useState(0)
  const [phase,setPhase] = useState('idle')
  const [result,setResult] = useState(null)
  const controller = useRef(null)
  useEffect(()=>()=>controller.current?.abort(),[])
  const request = requests[index]
  const busy = ['out','server','back'].includes(phase)
  const labels = [t('Salomlashish','Приветствие','Greeting'),t('Test javobi','Ответ на тест','Quiz answer'),t('Javobsiz test','Без ответа','Missing answer')]
  const status = {
    idle:t('So‘rov turini tanla va yubor.','Выбери и отправь запрос.','Choose a request and send it.'),
    out:t('Brauzer so‘rov yuboryapti…','Браузер отправляет запрос…','Browser sends the request…'),
    server:t('Server so‘rovni tekshiryapti…','Сервер проверяет запрос…','Server checks the request…'),
    back:t('Javob brauzerga qaytyapti…','Ответ возвращается в браузер…','Response travels back…'),
    done:'HTTP '+result?.status+' · '+result?.ms+' ms',
    error:t('Javob kelmadi. Qayta urinib ko‘r.','Нет ответа. Попробуй ещё раз.','No response. Try again.')
  }
  async function send() {
    const {method,path,body} = request
    controller.current = new AbortController()
    const {signal} = controller.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pause = ms => reduce ? Promise.resolve() : new Promise(resolve=>setTimeout(resolve,ms))
    setResult(null)
    setPhase('out')
    try {
      // The playback is slowed down separately from the real HTTP measurement.
      const start = performance.now()
      const response = await fetch(path,{method,signal:AbortSignal.any([signal,AbortSignal.timeout(10000)]),cache:'no-store',
        headers:body?{'Content-Type':'application/json'}:undefined,body:JSON.stringify(body)})
      const text = await response.text()
      const ms = Math.round(performance.now()-start)
      const content = response.headers.get('content-type')?.includes('application/json')
        ? JSON.stringify(JSON.parse(text),null,2) : text
      await pause(Math.max(0,950-ms))
      if (signal.aborted) return
      setPhase('server')
      await pause(660)
      if (signal.aborted) return
      setResult({status:response.status,content,ms})
      setPhase('back')
      await pause(950)
      if (!signal.aborted) setPhase('done')
    } catch {
      if (!signal.aborted) setPhase('error')
    }
  }
  const details = [
    t('Brauzer /api/hello manzilidan xabar so‘raydi. Express xabarni JSON shaklida yuboradi.',
      'Браузер запрашивает сообщение по адресу /api/hello. Express возвращает его в формате JSON.',
      'The browser requests a message from /api/hello. Express returns it as JSON.'),
    t('Ikkinchi savolga birinchi javobni yuboramiz. Sanash noldan boshlanadi. Server javobni tekshirib, correct maydonida natijani qaytaradi.',
      'Отправляем первый вариант ответа на второй вопрос. Нумерация начинается с нуля. Сервер проверяет ответ и возвращает результат в поле correct.',
      'We send the first choice for the second question. Indices start at zero. The server checks the answer and returns the result in correct.'),
    t('Bu safar answer maydonini tashlab ketdik. Server javobni tekshira olmaydi va 400 Bad Request qaytaradi. «Test javobi»ni tanlab, farqini ko‘r.',
      'В этот раз нет поля answer. Сервер не может проверить ответ и возвращает 400 Bad Request. Сравни с вариантом «Ответ на тест».',
      'This request omits answer. The server cannot check it and returns 400 Bad Request. Compare it with the quiz answer.')
  ]
  const steps = [
    ['API',t('Brauzer qaysi manzilga qanday ma’lumot yuborishi va qanday javob olishini API belgilaydi. Bu sahifada GET xabar oladi, POST esa javobni tekshirishga yuboradi.',
      'API определяет, куда отправить данные и что придёт в ответ. Здесь GET получает сообщение, а POST отправляет ответ на проверку.',
      'An API defines where to send data and what to expect back. Here GET retrieves a message and POST submits an answer for checking.')],
    ['Node.js + Express',t('Node.js serverda JavaScript kodini ishlatadi. Express so‘rov usuli va manziliga qarab kerakli funksiyani chaqiradi. Masalan, POST /api/quiz testni tekshiradi.',
      'Node.js запускает JavaScript на сервере. Express выбирает функцию по методу и адресу запроса. Например, POST /api/quiz проверяет ответ.',
      'Node.js runs JavaScript on the server. Express selects a function by HTTP method and path. For example, POST /api/quiz checks an answer.')],
    ['HTTP + JSON',t('HTTP kodi so‘rov qanday yakunlanganini bildiradi. 200 bo‘lsa, server so‘rovni bajargan. Test javobi xato bo‘lsa ham, tekshiruv muvaffaqiyatli o‘tib, JSON ichida correct qiymati false bo‘lishi mumkin.',
      'Код HTTP описывает итог запроса. 200 означает, что запрос выполнен. Даже при неверном ответе проверка может пройти успешно, а поле correct в JSON будет равно false.',
      'HTTP status describes the request. A 200 means it succeeded. Even a wrong quiz answer can be checked successfully, with correct set to false in the JSON.')]
  ]
  return <section id="backend">
    <div className="beHero">
      <div>
        <small>NODE.JS　/　EXPRESS　/　HTTP</small>
        <Glitch>Backend</Glitch>
        <p>{t('Tugmani bosganingdan keyin nima bo‘ladi? Brauzer so‘rov yuboradi, server uni qayta ishlaydi va javob qaytaradi.',
          'Что происходит после нажатия кнопки? Браузер отправляет запрос, сервер обрабатывает его и возвращает ответ.',
          'What happens after a click? The browser sends a request, the server processes it and sends a response back.')}</p>
      </div>
      <Network t={t} phase={phase} request={request} result={result}/>
      <div className="beControls">
        <div>{labels.map((label,i)=><button disabled={busy} aria-pressed={index===i} key={i} onClick={()=>{setIndex(i);setResult(null);setPhase('idle')}}>{label}</button>)}</div>
        <button className="cta" disabled={busy} onClick={send}>{t('So‘rov yuborish','Отправить запрос','Send request')} ↗</button>
        <output>{status[phase]}</output>
      </div>
    </div>
    <div className="beTrace">
      <small>01　/　HTTP</small>
      <h3>{t('So‘rov va javob','Запрос и ответ','Request and response')}</h3>
      <p>{details[index]}</p>
      <div className="bePair">
        <div className="console"><div className="tab">{request.method} {request.path}</div>
          <pre key={index}>{request.body?JSON.stringify(request.body,null,2):t('So‘rov tanasi bo‘sh','Без тела запроса','No request body')}</pre>
        </div>
        <div className="console"><div className="tab">{phase==='done'?'HTTP '+result.status:t('Javob','Ответ','Response')}</div>
          <pre key={phase==='done'}>{phase==='done'?result.content:status[phase]}</pre>
        </div>
      </div>
      <p className="timing">{t('Animatsiya sekinlashtirilgan. Vaqt brauzer so‘rov yuborganidan javobni to‘liq o‘qigunigacha o‘lchanadi.',
        'Анимация замедлена. Время измеряется от отправки запроса до полного чтения ответа браузером.',
        'Playback is slowed down. Timing runs from sending the request to reading the full response in the browser.')}</p>
      <details>
        <summary>{t('Bu so‘rov JavaScript’da qanday yoziladi?', 'Как написать этот запрос на JavaScript?', 'How do I send this request in JavaScript?')}</summary>
        <pre>{'const response = await fetch("'+request.path+'"'+(request.body?
          ', {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify('+JSON.stringify(request.body)+')\n}' : '')+
          ')\nconsole.log(response.status)\nconsole.log(await response.text())'}</pre>
      </details>
    </div>
    <div className="beGuide">
      <small>02　/　{t('Jarayon','Процесс','Process')}</small>
      <h3>{t('Server ichida nima bo‘ladi?','Что происходит на сервере?','Inside the server')}</h3>
      {steps.map(([title,text],i)=><div key={title}><h4>{title}</h4><div><p>{text}</p>
        <div className="pipeline">{[
          [request.method,request.path],
          ['Express',request.body?'app.post()':'app.get()',index===2?'sendStatus()':'res.json()'],
          index===2?['400','Bad Request']:['200','JSON',index===0?'message':'correct']
        ][i].map(label=><code className="on" key={label}>{label}</code>)}</div>
      </div></div>)}
    </div>
  </section>
}
