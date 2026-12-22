// Skickar sidor vars datum i sidkartan (src/lib/lastmod.ts) är högst DAYS dagar gammalt.
// Tidigare jämfördes mot ett sparat läge, men GitHub sparar ingen cache för deployment_status,
// så samma sju sidor skickades varje gång.
import { setTimeout as sleep } from 'node:timers/promises'

const host = 'www.surveydrone.se'
const origin = 'https://' + host
const key = '2380732697c048d9867c7773a14601fd'
const DAYS = 3

async function get(url) {
  const r = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(20000)})
  if (r.status !== 200) throw Error(url + ' returned ' + r.status)
  return r.text()
}
if ((await get(origin + '/' + key + '.txt')).trim() !== key) throw Error('IndexNow key mismatch')
const xml = await get(origin + '/sitemap.xml')
const pages = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => ({
  url: new URL(m[1].match(/<loc>(.*?)<\/loc>/)[1]).href,
  date: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}))
if (!pages.length || pages.some(p => new URL(p.url).origin !== origin)) throw Error('Unexpected sitemap')
const from = new Date(Date.now() - DAYS * 86400000).toISOString().slice(0, 10)
const urlList = pages.filter(p => p.date && p.date.slice(0, 10) >= from).map(p => p.url)
for (const url of urlList) { await get(url); await sleep(120) }
if (!urlList.length) console.log('No changes since', from)
else if (process.argv.includes('--dry')) console.log('Dry run', urlList.length, urlList.join('\n'))
else {
  const result = await fetch('https://api.indexnow.org/indexnow', {
    method:'POST', headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host,key,urlList}),signal:AbortSignal.timeout(25000)
  })
  console.log('IndexNow', result.status, urlList.length, urlList.join('\n'))
  if (![200,202].includes(result.status)) throw Error('IndexNow submission failed')
}
