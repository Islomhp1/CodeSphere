import React, { useEffect, useRef } from 'react'

const clamp = value => Math.max(0, Math.min(1, value))

// A single scroll position drives both the captions and the particle geometry.
function paint(ctx, progress, colors) {
  ctx.clearRect(0, 0, 900, 900)
  const ease = n => (1 - Math.cos(Math.PI * clamp(n))) / 2
  const wave = ease(progress - 1)
  const ring = ease(progress - 2)
  const heart = ease(progress - 3)
  const flower = ease(progress - 4)
  const turn = progress * 5
  for (let row = 0; row < 16; row++) {
    const depth = row / 15
    ctx.fillStyle = colors[Math.floor(row / 6)]
    for (let i = 0; i < 100; i++) {
      const position = i / 99
      const angle = position * 5 * Math.PI + turn + depth * .9
      const radius = 30 + position * 342
      let x = radius * Math.cos(angle)
      let y = radius * Math.sin(angle)
      const waveX = (position - .5) * 822
      const waveY = Math.sin(position * 9 + turn + depth * 2) * 160 + (depth - .5) * 298
      x += (waveX - x) * wave
      y += (waveY - y) * wave
      if (ring) {
        const a = position * Math.PI * 2
        const b = depth * Math.PI * 2 + turn
        const r = 265 + 119 * Math.cos(b)
        x += (r * Math.cos(a + turn) - x) * ring
        y += (r * Math.sin(a + turn) * .65 + 90 * Math.sin(b) - y) * ring
        if (heart) {
          const scale = (23 - depth * 11) * (1 + .05 * Math.sin(turn * 3))
          const h = 13*Math.cos(a) - 5*Math.cos(2*a) - 2*Math.cos(3*a) - Math.cos(4*a)
          x += (scale * 16 * Math.sin(a)**3 - x) * heart
          y += (-scale * h - 48 - y) * heart
          if (flower) {
            const theta = a / 2 + depth * .025
            const r = (398 - depth * 220) * Math.sin(5 * theta)
            x += (r * Math.cos(theta) - x) * flower
            y += (-r * Math.sin(theta) - y) * flower
          }
        }
      }
      ctx.globalAlpha = .28 + .72 * (1 - depth)
      const size = 1.5 + 3 * (1 - depth)
      ctx.beginPath()
      ctx.arc(450 + x, 450 + y, size, 0, 2*Math.PI)
      ctx.fill()
    }
  }
}

export default function CodeMotion({ t, theme, languagesUrl }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const hero = canvas.closest('#home')
    const story = hero.parentElement
    const copy = hero.querySelector('.copy')
    const planet = hero.querySelector('.planet')
    const captions = hero.querySelectorAll('.caption')
    story.style.setProperty('--scenes', captions.length + 1)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const style = getComputedStyle(hero)
    const colors = ['--light','--blue','--edge'].map(key => style.getPropertyValue(key).trim())
    let frame, target = 0, progress = 0
    let previousTime = 0

    function render() {
      const intro = clamp(1 - progress)
      copy.inert = intro <= .5
      planet.inert = intro < .3
      planet.querySelector('canvas').hidden = intro === 0
      hero.style.setProperty('--intro', intro)
      hero.style.setProperty('--progress', progress / captions.length)
      captions.forEach((caption, i) => {
        const delta = i + 1 - progress
        const visibility = clamp((.5 - Math.abs(delta)) * 4)
        caption.inert = visibility < .25
        caption.style.opacity = visibility
        caption.style.translate = '0 ' + (delta * 52) + 'px'
      })
      if (intro < 1) paint(ctx, progress, colors)
    }
    function tick(now) {
      const elapsed = Math.min(40, now - previousTime)
      previousTime = now
      progress += (target-progress) * (1 - Math.exp(-elapsed / 85))
      if (Math.abs(progress-target) < .001) progress = target
      render()
      frame = progress === target ? null : requestAnimationFrame(tick)
    }
    function update() {
      target = captions.length * clamp(window.scrollY / (story.offsetHeight - hero.offsetHeight))
      if (reduce.matches) {
        cancelAnimationFrame(frame)
        frame = null
        progress = Math.round(target)
        render()
      } else if (!frame) frame = requestAnimationFrame(tick)
    }
    progress = captions.length * clamp(window.scrollY / (story.offsetHeight - hero.offsetHeight))
    update()
    window.addEventListener('scroll', update, { passive:true })
    window.addEventListener('resize', update)
    reduce.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reduce.removeEventListener('change', update)
    }
  }, [theme])

  return <>
    <canvas className="particles" width="900" height="900" ref={ref} aria-hidden="true"/>
    <div className="caption spiral">
      <h2>{t('Nuqtadan spiralga','От точки к спирали','From dot to spiral')}</h2>
      <p>{t('Har bir nuqtani biroz burib, markazdan uzoqlashtirsang, spiral hosil bo‘ladi.',
        'С каждым шагом угол и радиус растут. Точки складываются в спираль.',
        'Increase the angle and radius with each point to draw a spiral.')}</p>
      <code>x = r * Math.cos(a)<br/>y = r * Math.sin(a)</code>
    </div>
    <div className="caption wave">
      <h2>{t('Koddan to‘lqingacha','Волна из кода','A wave in code')}</h2>
      <p>{t('Sinus har bir nuqtaning balandligini belgilaydi. Sahifani tepaga aylantirsang, to‘lqin yana spiralga aylanadi.',
        'Синус задаёт высоту каждой точки. Прокрути вверх, и волна снова свернётся в спираль.',
        'Sine sets the height of each dot. Scroll up to curl the wave back into a spiral.')}</p>
      <code>y = Math.sin(x + t) * 160</code>
    </div>
    <div className="caption">
      <h2>{t('Aylanadan halqaga','От круга к тору','From circle to torus')}</h2>
      <p>{t('Kichik aylanani katta aylana bo‘ylab yurgiz. Nuqtalar chizgan halqa geometriyada tor deb ataladi.',
        'Проведи маленькую окружность вдоль большой. Получится объёмное кольцо — тор.',
        'Sweep a small circle around a larger one. The resulting ring is called a torus.')}</p>
      <code>r = 265 + 119 * Math.cos(b)<br/>x = r * Math.cos(a)</code>
    </div>
    <div className="caption">
      <h2>{t('Koddan yurak','Сердце из кода','A heart in code')}</h2>
      <p>{t('Sinusni kubga oshirsang, yurakning ikki yoni chiziladi. Balandligini esa to‘rtta kosinus belgilaydi.',
        'Синус в кубе задаёт ширину сердца, а четыре косинуса — высоту каждой точки.',
        'Sine cubed sets the width of the heart. Four cosine terms set the height of each dot.')}</p>
      <code>x = 16 * Math.sin(a) ** 3</code>
    </div>
    <div className="caption flower">
      <h2>{t('Formuladan gulga','Цветок из формулы','A flower in code')}</h2>
      <p>{t('Burchak o‘zgarganda radius ham o‘zgaradi. Sinus ichidagi 5 soni gulga beshta yaproq beradi.',
        'Радиус меняется вместе с углом. Множитель 5 внутри синуса даёт пять лепестков.',
        'The radius changes with the angle. The 5 inside the sine function gives this flower five petals.')}</p>
      <code>r = Math.sin(5 * a)</code>
      <a href={languagesUrl}>{t('Tillarni o‘rganish','Изучить языки','Explore languages')} →</a>
    </div>
  </>
}
