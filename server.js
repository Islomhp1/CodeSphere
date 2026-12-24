import express from 'express'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { createServer as httpServer } from 'node:http'
import { routes, metadata } from './src/pages.js'

const app = express()
app.enable('strict routing')
app.enable('case sensitive routing')
const server = httpServer(app)
app.disable('x-powered-by')
app.use(express.json({limit:'8kb'}))
app.get('/api/hello', (req, res) => res.json({ status: 200, message: 'Hello, CodeSphere!' }))

const answers = [
  [1, 0, 2, 1, 2], // JavaScript
  [0, 1, 2, 0, 2], // Frontend
  [1, 0, 2, 1, 0], // Backend
  [2, 1, 0, 2, 1]  // Algorithms
].flat()
app.post('/api/quiz', (req, res) => {
  const { question, answer } = req.body ?? {}
  if (!Number.isInteger(question) || question < 0 || question >= answers.length ||
      !Number.isInteger(answer) || answer < 0 || answer >= 3) {
    return res.sendStatus(400)
  }
  res.json({ correct: answers[question] === answer, solution: answers[question] })
})

const production = process.argv.includes('--production')
if (production) app.set('env','production')
const port = Number(process.env.PORT || 5173)
const host = production ? '0.0.0.0' : '127.0.0.1'
const origin = new URL(process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'http://127.0.0.1:'+port).origin
const paths = routes.map(route=>origin+route.path)
app.get('/robots.txt', (req,res)=>res.type('text').send(
  'User-agent: *\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n'
))
app.get('/sitemap.xml', (req,res)=>res.type('xml').send(
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
  paths.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>'
))
app.get('/index.html',(req,res)=>res.redirect(301,'/'))
const template = readFileSync(new URL(production?'./dist/index.html':'./index.html',import.meta.url),'utf8')
let vite
if (production) {
  app.use('/assets',express.static(fileURLToPath(new URL('./dist/assets/',import.meta.url)),{immutable:true,maxAge:'1y'}))
  app.use(express.static(fileURLToPath(new URL('./dist/', import.meta.url)),{index:false}))
} else {
  const { createServer } = await import('vite')
  vite = await createServer({appType:'custom',server:{ middlewareMode:true, hmr:{server} }})
  app.use(vite.middlewares)
}

function tags(name,items) {
  return items.map(item=>'<'+name+' data-page '+Object.entries(item)
    .map(([key,value])=>key+'="'+value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"')
    .join(' ')+'>').join('\n')
}
app.get(routes.filter(route=>route.path!=='/').map(route=>route.path+'/'),(req,res)=>res.redirect(301,req.path.slice(0,-1)))
app.get(routes.map(route=>route.path), async (req,res)=>{
  const route = routes.find(item=>item.path===req.path)
  if (!route) return res.sendStatus(404)
  const page = metadata(route,origin)
  const html = vite ? await vite.transformIndexHtml(req.path,template) : template
  const navigation = routes.filter(item=>item.lang===route.lang)
    .map(item=>'<a href="'+item.path+'">'+metadata(item,origin).heading+'</a>').join(' · ')
  res.type('html').send(html.replace('lang="uz"','lang="'+route.lang+'"')
    .replace('<title>CodeSphere</title>','<title>'+page.title+'</title>\n'+tags('link',page.links)+tags('meta',page.meta))
    .replace('<div id="root"></div>','<div id="root" style="color:white"><h1>'+page.heading+'</h1><p>'+page.description+'</p><nav>'+navigation+'</nav></div>'))
})
app.use((req,res)=>res.sendStatus(404))
server.listen(port, host, () => console.log('CodeSphere '+origin))
export default server
