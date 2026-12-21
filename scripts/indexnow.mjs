// Compare public text, not Next.js build IDs. Only send after the public key is live.
import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { setTimeout as sleep } from 'node:timers/promises'

const host = 'www.surveydrone.se'
const origin = 'https://' + host
const key = '2380732697c048d9867c7773a14601fd'
const file = '.indexnow/state.json'
const initial = ['/', '/en', '/tjanster/termisk-inspektion', '/tjanster/takinspektion',
  '/kunskapsbank/vanliga-fasadskador-och-hur-de-upptacks',
  '/kunskapsbank/besiktning-av-solcellsanlaggning-checklista',
  '/kunskapsbank/byggdokumentation-med-dronare'].map(path => origin + path)

async function get(url) {
  const r = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(20000)})
  if (r.status !== 200) throw Error(url + ' returned ' + r.status)
  return r.text()
}
const previous = await readFile(file,'utf8').then(JSON.parse, e => {
  if (e.code !== 'ENOENT') throw e
  return null
})
if ((await get(origin + '/' + key + '.txt')).trim() !== key) throw Error('IndexNow key mismatch')
const xml = await get(origin + '/sitemap.xml')
const urls = [...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).href))]
if (!urls.length || urls.some(u=>new URL(u).origin !== origin)) throw Error('Unexpected sitemap')
const current = {}
for (const url of urls) {
  const html = await get(url)
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]
  if (!main) throw Error('Missing main on '+url)
  const text = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
  const meta = html.match(/<title>.*?<\/title>|<meta name="description"[^>]*>/gi) || []
  current[url] = createHash('sha256').update([...meta,text].join('\n')).digest('hex')
  await sleep(120)
}
const urlList = previous ? urls.filter(url => previous[url] !== current[url]) : initial.filter(url => current[url])
if (urlList.length) {
  const result = await fetch('https://api.indexnow.org/indexnow', {
    method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host,key,urlList}),signal:AbortSignal.timeout(25000)
  })
  console.log('IndexNow',result.status,urlList)
  if (![200,202].includes(result.status)) throw Error('IndexNow submission failed')
} else console.log('No changes')
await writeFile(file,JSON.stringify(current))
