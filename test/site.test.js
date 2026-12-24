import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { routes } from '../src/pages.js'
import { questions } from '../src/questions.js'

process.env.PORT = '0'
process.env.SITE_URL = 'https://codesphere.test'
process.argv.push('--production')
const {default:server} = await import('../server.js')
if (!server.listening) await once(server,'listening')
after(()=>server.close())
const get = (path,options)=>fetch('http://127.0.0.1:'+server.address().port+path,options)

test('Localized HTML, canonical URLs, social previews and sitemap', async ()=>{
  const sitemap = await (await get('/sitemap.xml')).text()
  const titles = new Set()
  for (const {lang,path} of routes) {
    const response = await get(path)
    assert.equal(response.status,200,path)
    const html = await response.text()
    assert.ok(html.includes('<html lang="'+lang+'">'))
    assert.ok(html.includes('rel="canonical" href="'+process.env.SITE_URL+path+'"'))
    assert.ok(html.includes('property="og:image" content="'+process.env.SITE_URL+'/preview.png"'))
    assert.equal(html.match(/hreflang=/g).length,4)
    assert.ok(sitemap.includes('<loc>'+process.env.SITE_URL+path+'</loc>'))
    titles.add(html.match(/<title>(.+)<\/title>/)[1])
  }
  assert.equal(titles.size,18)
  for (const path of ['/robots.txt','/favicon.svg','/preview.png','/apple-touch-icon.png']) {
    assert.equal((await get(path)).status,200,path)
  }
  assert.equal((await get('/missing')).status,404)
  assert.equal((await get('/en/quiz/',{redirect:'manual'})).status,301)
})

test('Server greeting, quiz answers and invalid requests', async ()=>{
  assert.equal((await (await get('/api/hello')).json()).status,200)
  const quiz = (question,answer)=>get('/api/quiz',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,answer})
  })
  const bank = questions(uz=>uz)
  assert.equal(bank.length,20)
  for (const [id,question] of bank.entries()) {
    const verdict = await (await quiz(id,0)).json()
    assert.ok(question[3][verdict.solution])
    assert.equal((await (await quiz(id,verdict.solution)).json()).correct,true)
  }
  for (const args of [[1],[20,0],[-1,0],[1,3]]) assert.equal((await quiz(...args)).status,400)
})
