import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import '@fontsource-variable/inter'
import Globe from './Globe'
import CodeMotion from './CodeMotion'
import './style.css'
import Quiz from './Quiz'
import Stats from './Stats'
import Glitch, { replayGlitch } from './Glitch'
import Backend from './Backend'
import Frontend from './Frontend'
import LanguageAtlas from './LanguageAtlas'
import {languages,ids,pathFor,routes,metadata} from './pages'

const themes = ['Fusion', 'Cosmic Blue', 'Cyber Purple', 'Matrix Emerald']
const examples = {
  JavaScript: 'console.log("Salom!")',
  Python: 'print("Salom!")',
  Java: 'System.out.println("Salom!");',
  'C++': 'std::cout << "Salom!";',
  'C#': 'Console.WriteLine("Salom!");'
}

function readChoice(key) {
  try { return localStorage.getItem(key) } catch { return null }
}

function saveChoice(key, value) {
  try { localStorage.setItem(key, value) } catch { /* Storage is optional. */ }
}

function useChoice(key, options) {
  const [value, setValue] = useState(() => {
    const saved = readChoice(key)
    return options.includes(saved) ? saved : options[0]
  })
  useEffect(() => { saveChoice(key, value) }, [key,value])
  return [value, setValue]
}

function Picker({ value, onChange, label, palette = false }) {
  const menu = useRef(null)
  const options = palette ? themes : languages
  function close() {
    menu.current.open = false
    menu.current.querySelector('summary').focus()
  }
  useEffect(() => {
    function outside(event) {
      if (!menu.current.contains(event.target)) menu.current.open = false
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])
  return <details className={palette ? 'language palette' : 'language'} ref={menu} onKeyDown={e => {
    if (e.key === 'Escape') close()
  }}>
    <summary aria-label={label + ' · ' + value.toUpperCase()} title={label}>
      {palette ? <i className="swatch"/> : <>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>
      </svg>
      {value.toUpperCase()}</>}
    </summary>
    <div>{options.map((id,i) =>
      <button key={id} lang={palette ? undefined : id} aria-pressed={value===id} onClick={()=>{onChange(id); close()}}>
        {palette ? <><i className="swatch" data-theme={id}/>{id}</> :
          <><small>{id.toUpperCase()}</small>{['O‘zbekcha','Русский','English'][i]}</>}
      </button>
    )}</div>
  </details>
}

function Title({ text }) {
  const [display, setDisplay] = useState(text)
  useEffect(() => {
    setDisplay(text)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let index = 0
    const timer = setInterval(() => {
      index++
      setDisplay(text.split('').map((c,i) => i < index || i >= index + 3 || c === ' ' ? c : '{}#01'[Math.floor(Math.random()*5)]).join(''))
      if (index >= text.length) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [text])
  return <span className="decode" onMouseEnter={e=>replayGlitch(e.currentTarget)}>{text}<b data-text={display} key={text} aria-hidden="true">{display}</b></span>
}

function currentPage() {
  const route = routes.find(item=>item.path===location.pathname) || routes[0]
  const legacy = location.hash.slice(1)
  if (!ids.includes(legacy)) return route
  const saved = readChoice('language')
  const lang = location.pathname==='/' && languages.includes(saved) ? saved : route.lang
  history.replaceState(null,'',pathFor(legacy,lang)+location.search)
  return {id:legacy,lang}
}

function App() {
  const [route,setRoute] = useState(currentPage)
  const {id:active,lang} = route
  const footer = useRef(null)
  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>{
      entry.target.classList.toggle('revealed',entry.intersectionRatio >= .65)
    },{threshold:.65})
    observer.observe(footer.current)
    return ()=>observer.disconnect()
  },[])
  function navigate(id,language) {
    if (id===active && language===lang) {
      window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      return
    }
    history.pushState(null,'',pathFor(id,language))
    setRoute({id,lang:language})
  }
  function follow(e) {
    const link = e.target.closest('a')
    if (!link || link.origin!==location.origin || link.target || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button!==0) return
    const next = routes.find(item=>item.path===link.pathname)
    if (!next) return
    e.preventDefault()
    navigate(next.id,next.lang)
  }
  const [theme, setTheme] = useChoice('theme', themes)
  function changeTheme(name) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(name)
      return
    }
    document.startViewTransition(() => flushSync(() => setTheme(name)))
  }
  const [code, setCode] = useState('JavaScript')
  const [stage, setStage] = useState(0)
  const [likes, setLikes] = useState(0)
  const [sorted, setSorted] = useState(false)
  const t = (uz,ru,en) => [uz,ru,en][languages.indexOf(lang)]
  const nav = [t('Asosiy','Главная','Home'),t('Tillar','Языки','Languages'),'Frontend','Backend',t('Statistika','Статистика','Statistics'),t('Test','Тест','Quiz')]
  const greeting = t('Salom!', 'Привет!', 'Hello!')
  const snippet = name => examples[name].replace('Salom!', greeting)
  const title = nav[ids.indexOf(active)]
  useEffect(() => {
    document.documentElement.lang = lang
    saveChoice('language',lang)
    const origin = new URL(document.querySelector('link[rel=canonical]')?.href || location.href).origin
    const page = metadata(route,origin)
    document.title = page.title
    for (const name of ['link','meta']) {
      const entries = name==='link'?page.links:page.meta
      document.querySelectorAll(name+'[data-page]').forEach((node,i)=>{
        for (const [key,value] of Object.entries(entries[i])) node.setAttribute(key,value)
      })
    }
  }, [route])
  useEffect(() => {
    document.querySelector('main').focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [active])
  useEffect(() => {
    const update = () => setRoute(currentPage())
    window.addEventListener('popstate', update)
    window.addEventListener('hashchange', update)
    const timer = setInterval(() => {
      if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const top = document.querySelector('header').offsetHeight
      const item = [...document.querySelectorAll('.decode b, .glitch')].find(item => {
        const rect = item.getBoundingClientRect()
        return !item.closest('[inert]') && rect.height && rect.top >= top && rect.bottom <= innerHeight
      })
      if (!item || item.matches(':hover')) return
      replayGlitch(item)
    }, 60000)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('popstate', update)
      clearInterval(timer)
    }
  }, [])

  return <div data-theme={theme} data-page-id={active} onClick={follow}>
    <header>
      <a className="brand" href={pathFor('home',lang)}><span className="mark">&lt;/&gt;</span>CodeSphere</a>
      <nav>{ids.map((id,i) => (
        <a key={id} href={pathFor(id,lang)} aria-current={active===id ? 'page' : undefined}>{nav[i]}</a>
      ))}</nav>
      <div className="settings">
        <Picker palette value={theme} onChange={changeTheme} label={t('Rang','Цвет','Theme')} />
        <Picker value={lang} onChange={language=>navigate(active,language)} label={t('Til','Язык','Language')} />
      </div>
    </header>
    <main tabIndex={-1} aria-label={title}>
      {active === 'home' && <div className="story">
      <section id="home">
        <div className="progress" aria-hidden="true"/>
        <div className="rain" aria-hidden="true">
          {Array.from({length:34},(_,i)=><i key={i} style={{left:i*3+'%',animationDelay:-(i*17%23)+'s',animationDuration:12+i%9+'s'}}>{'01<>0{}01/1001;010'.slice(i%8)}</i>)}
          <strong>JS</strong><strong>Python</strong><strong>C++</strong>
        </div>
        <div className="copy">
          <h1><Title key={lang} text={t('Dasturlash','Открой мир','Explore the world')}/>
            <span>{t('olamini kashf et.','программирования.','of programming.')}</span>
          </h1>
          <p>{t('Birinchi kodingdan katta loyihalargacha.','От первой строки кода до больших проектов.','From your first line of code to big projects.')}</p>
          <a className="cta" href={pathFor('languages',lang)}>{t('Boshlash','Начать','Start')} ↗</a>
        </div>
        <div className="planet"><Globe theme={theme} label={t('Aylanayotgan Yer','Вращающаяся Земля','Rotating Earth')}/></div>
        <CodeMotion t={t} theme={theme} languagesUrl={pathFor('languages',lang)}/>
        <div className="down" aria-hidden="true"/>
      </section>
      </div>}
      {active === 'languages' && <LanguageAtlas t={t} code={code} setCode={setCode} greeting={greeting} snippet={snippet(code)}/>}
      {active === 'frontend' && <Frontend t={t} stage={stage} setStage={setStage} likes={likes} setLikes={setLikes}/>}
      {active === 'backend' && <Backend t={t}/>}
      {active === 'stats' && <Stats t={t} snippet={snippet} names={Object.keys(examples)} sorted={sorted} setSorted={setSorted}/>}
      <React.Activity mode={active==='quiz'?'visible':'hidden'}><Quiz t={t} lang={lang}/></React.Activity>
    </main>
    <footer ref={footer} onFocus={e=>{
      const label = e.target.querySelector('.glitch')
      if (label && e.target.matches(':focus-visible')) replayGlitch(label)
    }}>
      <span>{t('Muallif','Автор','Author')} · <a href="https://github.com/Islomhp1" target="_blank" rel="noreferrer"><Glitch as="span">Islombek</Glitch></a></span>
      <a href="https://github.com/Islomhp1/CodeSphere" target="_blank" rel="noreferrer"><Glitch as="span">GitHub ↗</Glitch></a>
    </footer>
    </div>
}
createRoot(document.getElementById('root')).render(<App />)
