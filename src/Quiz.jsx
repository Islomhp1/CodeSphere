import Glitch from './Glitch'
import React, { useRef, useState } from 'react'
import { questions } from './questions'
import './quiz.css'
import {pathFor} from './pages'

// Short worked examples, shown only after the server has checked the answer.
const traces = [
  ['[]','Array.isArray([])','true'],
  ['[1, 2, 3]','0 · 1 · 2','length = 3'],
  ['"2" + 3','"2" + "3"','"23"'],
  ['0.30000000000000004','≠ 0.3','false'],
  ['1 · 2 · 3','× 2','2 · 4 · 6'],
  ['Tab','Enter','click'],
  ['repeat(3, 1fr)','1fr | 1fr | 1fr'],
  ['0px','8px','24px'],
  ['likes = 0','setLikes(1)','♥ 1'],
  ['10 + 100 + 10','120px'],
  ['GET','/api/hello','200 OK'],
  ['POST','/api/quiz','JSON'],
  ['{"question":1}','answer?','400'],
  ['200 OK','correct','false'],
  ['JSON.parse(\'{"ok":true}\')','{ ok: true }'],
  ['00000000 … 11111111','0 … 255'],
  ['15','7','3','1','0'],
  ['R × 2','G × 2','B × 2','× 8'],
  ['★★★★','★★★★','★★★★'],
  ['101010₂','32 + 8 + 2','42']
]

function Example({id}) {
  return <div className="worked">{traces[id].map((part,i)=>
    <code key={i} style={{animationDelay:i*85+'ms',borderRadius:id===7?part:undefined}}>{part}</code>
  )}</div>
}

function Dial({value,total,label,percent=false}) {
  return <svg className="quizDial" viewBox="0 0 320 320" aria-hidden="true">
    <defs><linearGradient id="points" x2="1" y2="1"><stop stopColor="var(--light)"/><stop offset=".55" stopColor="var(--blue)"/><stop offset="1" stopColor="var(--edge)"/></linearGradient></defs>
    <circle cx="160" cy="160" r="149" stroke="var(--blue)" strokeWidth="4" strokeDasharray="1 7" opacity=".65" fill="none"/>
    <g fill="none" strokeWidth="20" transform="rotate(-90 160 160)">
      <circle cx="160" cy="160" r="124" stroke="var(--qline)"/>
      <circle className="scoreArc" cx="160" cy="160" r="124" pathLength="100" stroke="url(#points)" strokeDasharray="100" strokeDashoffset={100-value*100/total}/>
      <circle cx="160" cy="160" r="124" pathLength="100" stroke="var(--space)" strokeWidth="23" strokeDasharray={'.55 '+(100/total-.55)}/>
    </g>
    <circle cx="160" cy="160" r="102" stroke="var(--qline)" fill="none"/>
    <g textAnchor="middle" fill="white">
      <text x="160" y="167" fontWeight="760" fontSize="52">{percent?Math.round(value*100/total)+'%':value+'/'+total}</text>
      <text x="160" y="201" fill="var(--light)" fontSize="16">{label}</text>
    </g>
  </svg>
}

export default function Quiz({t,lang}) {
  const bank = questions(t)
  const topics = ['JavaScript','Frontend','Backend',t('Algoritm va bitlar','Алгоритмы и биты','Algorithms & bits')]
  const all = bank.map((_,i)=>i)
  const [ids,setIds] = useState(all)
  const [answers,setAnswers] = useState([])
  const [step,setStep] = useState(0)
  const [sending,setSending] = useState(false)
  const [error,setError] = useState(false)
  const root = useRef(null)
  const score = answers.filter(a=>a.correct).length
  const missed = ids.filter((_,i)=>answers[i] && !answers[i].correct)
  const done = step===ids.length
  const result = answers[step]
  const [topic,prompt,code,choices,hint] = bank[ids[step]] || []
  const topicRows = topics.map((name,index)=>({
    name,index,items:ids.flatMap((id,i)=>bank[id][0]===index?[i]:[])
  })).filter(row=>row.items.length)
  const correct = t('To‘g‘ri','Верно','Correct')
  const mistakes = t('Xatolar','Ошибки','Mistakes')
  function move(to) {
    setStep(to)
    root.current.focus({preventScroll:true})
    window.scrollTo({top:0,behavior:'instant'})
  }
  function restart(list) {
    setIds(list)
    setAnswers([])
    move(0)
  }
  async function check(answer) {
    if (sending || result) return
    setSending(true)
    setError(false)
    try {
      const response = await fetch('/api/quiz',{
        method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(10000),
        body:JSON.stringify({question:ids[step],answer})
      })
      if (!response.ok) throw Error()
      const verdict = await response.json()
      setAnswers(prev=>[...prev,{...verdict,answer}])
    } catch { setError(true) }
    finally { setSending(false) }
  }
  return <section id="quiz" ref={root} tabIndex={-1} aria-label={t('Test','Тест','Quiz')}>
    {done ? <div className="summaryQuiz">
      <div className="quizTop">
        <div>
          <small>CODESPHERE　/　{t('Natija','Итоги','Results')}</small>
          <Glitch>{!missed.length?t('Hammasi to‘g‘ri!','Всё верно!','Perfect score!'):t('Test yakunlandi','Тест завершён','Quiz complete')}</Glitch>
          <p>{correct} · {score}/{ids.length}　 {mistakes} · {missed.length}</p>
          <div className="quizActions">
            {!!missed.length && <button className="cta" onClick={()=>restart(missed)}>{t('Xatolarni qayta ishlash','Повторить ошибки','Retry mistakes')} ↻</button>}
            <button onClick={()=>restart(all)}>{t('To‘liq test','Весь тест','Full quiz')} ↻</button>
          </div>
        </div>
        <Dial value={score} total={ids.length} label={correct} percent/>
      </div>
      <div className="topicScores">{topicRows.map(({name,index,items})=>{
        const hits = items.filter(i=>answers[i].correct).length
        return <div key={name}>{name}<b>{hits}/{items.length}</b>
          <div className="meter"><i style={{width:hits*100/items.length+'%'}}/></div>
          {hits<items.length && <a href={pathFor(['languages','frontend','backend','stats'][index],lang)}>{t('Mavzuni takrorlash','Повторить тему','Review topic')} ↗</a>}
        </div>
      })}</div>
      <h3>{t('Javoblar tahlili','Разбор ответов','Answer review')}</h3>
      {ids.map((id,i)=>{
        const [category,title,sample,options,why] = bank[id]
        const a = answers[i]
        return <details key={id}><summary><b className={a.correct?'right':'wrong'}>{a.correct?'✓':'×'}</b>{i+1}. {topics[category]} · {sample?.split('\n')[0] || title}</summary>
          <p>{title}</p>{sample && <pre>{sample}</pre>}
          <p>{t('Javobing','Твой ответ','Your answer')} · {options[a.answer]}</p>
          {!a.correct && <p className="right">{correct} · {options[a.solution]}</p>}
          <Example id={id}/><p>{why}</p>
        </details>
      })}
    </div> : <div className="quizGame">
      <div className="quizSide">
        <Glitch as="small">{t('CodeSphere　/　Test','CodeSphere　/　Тест','CodeSphere　/　Quiz')}</Glitch>
        <Dial value={answers.length} total={ids.length} label={t('Bajarildi','Пройдено','Completed')}/>
        <div className="tally"><span>{correct}<b className="right">{score}</b></span><span>{mistakes}<b className="wrong">{missed.length}</b></span></div>
        <div className="quizMap">{topicRows.map(({name,index,items})=>
          <div key={name} aria-current={topic===index?'step':undefined}>
            {name}<span>{items.map(i=><i key={i} className={answers[i]?(answers[i].correct?'right':'wrong'):i===step?'now':''}>
              {answers[i]?(answers[i].correct?'✓':'×'):i+1}
            </i>)}</span>
          </div>)}</div>
      </div>
      <div className="challenge" key={step}>
        <small>{String(step+1).padStart(2,'0')} / {ids.length}　·　{topics[topic]}</small>
        <h2>{prompt}</h2>
        {code && <pre>{code}</pre>}
        {choices.map((text,i)=>{
          const state = result?.solution===i?'right':result?.answer===i?'wrong':''
          return <button className={'choice '+state} key={i} disabled={sending || !!result} onClick={()=>check(i)}>
            <b>{'ABC'[i]}</b>{text}<span>{state==='right'?'✓':state?'×':''}</span>
          </button>
        })}
        {error && <p role="alert">{t('Server javob bermadi. Yana tanlab ko‘r.','Нет ответа сервера. Выбери ещё раз.','No response. Select an answer to retry.')}</p>}
        {sending && <p role="status">…</p>}
        {result && <div aria-live="polite" className="verdict">
          <strong className={result.correct?'right':'wrong'}>{result.correct?correct+'!':t('To‘g‘ri javob','Верный ответ','Correct answer')+' · '+choices[result.solution]}</strong>
          <Example id={ids[step]}/>
          <p>{hint}</p>
          <button className="cta" onClick={()=>move(step+1)}>{step===ids.length-1?t('Natijani ko‘rish','Результаты','See results'):t('Keyingi savol','Дальше','Next question')} →</button>
        </div>}
      </div>
    </div>}
  </section>
}
