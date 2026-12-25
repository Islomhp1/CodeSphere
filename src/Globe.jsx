import React, { useEffect, useRef } from 'react'
import { Vector3, Matrix4 } from 'three'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import atlas from 'world-atlas/land-110m.json'

const rad = Math.PI / 180
function point(lon, lat) {
  return new Vector3().setFromSphericalCoords(1, (90 - lat) * rad, lon * rad)
}

// Sample the land mask once. Each letter keeps its own place on the rotating sphere.
function makeLand() {
  const map = document.createElement('canvas')
  map.width = 1440
  map.height = 720
  const ctx = map.getContext('2d')
  const projection = geoEquirectangular().scale(720 / Math.PI).translate([720, 360])
  geoPath(projection, ctx)(feature(atlas, atlas.objects.land))
  ctx.fill()
  const pixels = ctx.getImageData(0, 0, 1440, 720).data
  const letters = []
  const coast = []
  for (let lat = -87; lat < 88; lat += .75) {
    for (let lon = -180; lon < 180; lon += .75 / Math.cos(lat * rad)) {
      const x = Math.floor((lon + 180) * 4)
      const y = Math.floor((90 - lat) * 4)
      const alpha = (y * 1440 + x) * 4 + 3
      if (pixels[alpha] > 100 && [4,-4,5760,-5760].some(offset => pixels[alpha+offset] < 100)) {
        coast.push(point(lon, lat))
      }
    }
  }
  for (let lat = -87; lat < 88; lat += 1.65) {
    for (let lon = -180; lon < 180; lon += 1.17 / Math.cos(lat * rad)) {
      const [x,y] = projection([lon,lat]).map(Math.floor)
      if (pixels[(y * 1440 + x) * 4 + 3] > 100) {
        letters.push({ position: point(lon, lat), index: Math.floor(Math.random() * 12) })
      }
    }
  }
  return { letters, coast }
}

const cities = [[69,41],[2,49],[77,28],[104,1],[139,36],[31,30],[37,-1],[18,-34],[116,40],[-74,41],[-122,38],[-46,-23],[151,-34],[55,25],[-99,19]].map(pair => point(...pair))
const routes = [[0,1],[0,2],[0,8],[1,5],[2,3],[2,13],[4,8],[5,6],[6,7],[1,9],[9,10],[9,11],[3,12],[10,14],[11,14],[8,3],[5,13]].map(([a,b]) =>
  Array.from({ length: 51 }, (_, i) => cities[a].clone().lerp(cities[b], i/50).normalize()
    .multiplyScalar(1 + .055 * cities[a].distanceTo(cities[b]) * Math.sin(i * Math.PI / 50)))
)

let land
export default function Globe({ theme, label }) {
  const ref = useRef(null)
  const longitude = useRef(-60 * rad)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const colors = getComputedStyle(canvas)
    const blue = colors.getPropertyValue('--blue').trim()
    const edge = colors.getPropertyValue('--edge').trim()
    const light = colors.getPropertyValue('--light').trim()
    const cosmic = theme === 'Cosmic Blue'
    const particles = cosmic || theme === 'Cyber Purple'
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    land ??= makeLand()
    const strip = document.createElement('canvas')
    strip.width = 360
    strip.height = 36
    const ink = strip.getContext('2d')
    ink.font = 'bold 26px monospace'
    ink.fillStyle = light
    ink.shadowColor = blue
    ink.shadowBlur = 6
    Array.from('01010{}<>/01').forEach((letter, i) => ink.fillText(letter, i*30+6, 27))

    let angle = longitude.current
    let lastX = null
    let frame, lastTime = 0, visible = false
    const v = new Vector3()
    const tilt = new Matrix4().makeRotationX(0.34)
    const rotation = new Matrix4()
    function project(p) {
      return v.copy(p).applyMatrix4(rotation)
    }
    function dot(x,y,size,color) {
      ctx.beginPath()
      ctx.arc(x,y,size,0,Math.PI*2)
      ctx.fillStyle = color
      ctx.fill()
    }
    function drawOcean() {
      const sea = ctx.createRadialGradient(0,0,0,0,0,488)
      sea.addColorStop(0, blue+'29')
      sea.addColorStop(.78, blue+'29')
      sea.addColorStop(.97, blue+'65')
      sea.addColorStop(1, blue)
      dot(0,0,488,sea)
      const rim = ctx.createLinearGradient(-320,-400,350,400)
      rim.addColorStop(0, '#e4ffff')
      rim.addColorStop(.4, blue)
      rim.addColorStop(1, edge)
      ctx.strokeStyle = rim
      ctx.lineWidth = 3
      ctx.shadowBlur = 22
      ctx.shadowColor = blue
      ctx.stroke()
      ctx.stroke()
      ctx.shadowBlur = 0
    }
    const ocean = document.createElement('canvas')
    ocean.width = ocean.height = canvas.width
    ctx.translate(600,600)
    drawOcean()
    ocean.getContext('2d').drawImage(canvas,0,0)
    const signalPoint = new Vector3()
    function draw(time) {
      rotation.makeRotationY(angle).premultiply(tilt)
      ctx.clearRect(-600,-600,1200,1200)
      ctx.drawImage(ocean,-600,-600)
      for (const { position, index } of land.letters) {
        const p = project(position)
        if (p.z <= 0) continue
        const width = 6 + p.z * 9
        ctx.globalAlpha = (.67 + index * .03) * Math.min(1,p.z * 8)
        if (particles) {
          ctx.fillStyle = cosmic && index > 7 ? '#ffdc94' : light
          ctx.fillRect(p.x*482, -p.y*482, 2+index/4, 2+index/4)
        } else {
          ctx.drawImage(strip,index*30,0,30,36,p.x*482-width/2,-p.y*482-9,width,18)
        }
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = cosmic ? '#ffe5b3' : light
      for (const position of land.coast) {
        const p = project(position)
        if (p.z > 0) ctx.fillRect(p.x*484,-p.y*484,3,3)
      }
      ctx.lineWidth = 1.8
      ctx.strokeStyle = light + 'da'
      routes.forEach((path,i) => {
        // Fade the whole connection before either city crosses the horizon.
        const depth = Math.min(project(path[0]).z,project(path.at(-1)).z)
        if (depth <= 0) return
        ctx.globalAlpha = Math.min(1,depth * 6)
        ctx.beginPath()
        for (const position of path) {
          const p = project(position)
          ctx.lineTo(p.x*488,-p.y*488)
        }
        ctx.stroke()
        const progress = (time/55 + i*17) % (path.length-1)
        const index = Math.floor(progress)
        const signal = project(signalPoint.lerpVectors(path[index],path[index+1],progress-index))
        dot(signal.x*488,-signal.y*488,3,'white')
      })
      ctx.globalAlpha = 1
      ctx.shadowColor = blue
      ctx.shadowBlur = 18
      for (const city of cities) {
        const p = project(city)
        if (p.z < 0) continue
        dot(p.x*488,-p.y*488,13,blue+'88')
        dot(p.x*488,-p.y*488,6,'white')
      }
      ctx.shadowBlur = 0
    }
    function animate(now) {
      if (lastX === null) angle += Math.min(now-lastTime,50) * .000065
      lastTime = now
      draw(now)
      frame = requestAnimationFrame(animate)
    }
    function refresh() {
      cancelAnimationFrame(frame)
      if (!visible) return
      draw(0)
      if (!reduce.matches) frame = requestAnimationFrame(animate)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    observer.observe(canvas)
    reduce.addEventListener('change', refresh)
    canvas.onkeydown = e => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      angle += e.key === 'ArrowLeft' ? -.15 : .15
      draw(lastTime)
    }
    canvas.onpointerdown = e => {
      canvas.setPointerCapture(e.pointerId)
      lastX = e.clientX
    }
    canvas.onpointermove = e => {
      if (lastX === null) return
      angle += (e.clientX - lastX) * 4 / canvas.clientWidth
      lastX = e.clientX
      if (reduce.matches) draw(0)
    }
    canvas.onlostpointercapture = () => { lastX = null }
    refresh()
    return () => {
      longitude.current = angle
      observer.disconnect()
      reduce.removeEventListener('change', refresh)
      cancelAnimationFrame(frame)
      ctx.resetTransform()
      ctx.clearRect(0,0,canvas.width,canvas.height)
    }
  }, [theme])
  return <canvas ref={ref} tabIndex={0} width="1200" height="1200" aria-label={label} />
}
