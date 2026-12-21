// Run from project root after next build. Optional baseline: --before 3111
const fs = require('node:fs')
const assert = require('node:assert/strict')
const { parse } = require('next/dist/compiled/node-html-parser')
const origin = 'https://www.surveydrone.se'

async function inspect(root) {
  async function get(path) {
    const res = await fetch(
      'http://127.0.0.1:' + Number(root) + '/' + path.slice(1),
      { redirect: 'manual' },
    )
    assert.equal(res.status, 200, path)
    return res.text()
  }

  const pages = {}
  const paths = [
    ...(await get('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname)
  assert.equal(new Set(paths).size, 132)
  assert.equal(paths.length, 132)
  for (const path of paths) {
    const html = parse(await get(path))
    const all = (selector) => html.querySelectorAll(selector)
    const meta = (key) =>
      all('meta')
        .filter((n) =>
          [n.getAttribute('name'), n.getAttribute('property')].includes(key),
        )
        .map((n) => n.getAttribute('content'))
    const lang = html.querySelector('html').getAttribute('lang')
    const en = /^\/en(\/|$)/.test(path)
    assert.equal(lang, en ? 'en' : 'sv', path)
    const stable = {
      title: html.querySelector('title').text,
      h1: all('h1').map((n) => n.text),
      links: all('link[rel=canonical],link[hreflang]').map((n) => n.outerHTML),
      robots: meta('robots'),
    }
    const nodes = []
    function visit(v) {
      if (!v || typeof v !== 'object') return
      if (v['@type']) nodes.push(v)
      Object.values(v).forEach(visit)
    }
    for (const script of all('script[type="application/ld+json"]'))
      visit(JSON.parse(script.rawText))
    const out = new Set()
    for (const a of all('a[href]')) {
      if (/\bnofollow\b/i.test(a.getAttribute('rel') || '')) continue
      const u = new URL(a.getAttribute('href'), origin + path)
      if (
        u.origin === origin &&
        u.pathname !== path &&
        paths.includes(u.pathname)
      )
        out.add(u.pathname)
    }
    const image = origin + '/social/surveydrone-' + lang + '.png'
    const desc = meta('description')[0] || ''
    const social = ['og:image', 'twitter:image'].every(
      (k) => meta(k).length === 1 && meta(k)[0] === image,
    )
    const service = nodes.some((n) => n['@type'] === 'Service')
    const legacy = nodes.some((n) => n['@type'] === 'ProfessionalService')
    const incomplete = nodes.some(
      (n) => n['@type'] === 'Offer' && n.price == null && !n.priceSpecification,
    )
    pages[path] = {
      lang,
      stable,
      desc,
      social,
      service,
      legacy,
      incomplete,
      out: [...out],
      sources: [],
    }
    if (root === port) {
      assert.deepEqual(meta('og:image:width'), ['1200'])
      assert.deepEqual(meta('og:image:height'), ['630'])
      assert.deepEqual(meta('twitter:card'), ['summary_large_image'])
      assert.deepEqual(meta('og:type'), ['website'])
      assert.equal(all('link[rel=canonical]').length, 1)
      assert.equal(
        new URL(all('link[rel=canonical]')[0].getAttribute('href')).pathname,
        path,
      )
      assert.deepEqual(meta('description'), [desc])
      for (const k of [
        'og:title',
        'og:type',
        'og:url',
        'og:image:alt',
        'twitter:image:alt',
      ])
        assert.ok(meta(k)[0], path + ' ' + k)
      for (const k of ['og:description', 'twitter:description'])
        assert.deepEqual(meta(k), [desc])
      assert.deepEqual(meta('og:locale'), [en ? 'en_US' : 'sv_SE'])
      assert.equal(new URL(meta('og:url')[0]).pathname, path)
      assert.ok(
        desc && desc.length <= 160 && social && !legacy && !incomplete,
        path,
      )
      for (const s of nodes.filter((n) => n['@type'] === 'Service')) {
        assert.equal(s.provider['@type'], 'Organization')
        assert.equal(s.provider['@id'], origin + '/#organization')
      }
    }
  }
  for (const [p, row] of Object.entries(pages))
    for (const u of row.out) pages[u].sources.push(p)
  for (const lang of ['sv', 'en']) {
    const rows = Object.values(pages).filter((r) => r.lang === lang)
    const count = (f) => rows.filter(f).length
    console.log(root, lang, {
      pages: rows.length,
      long: count((r) => r.desc.length > 160),
      missingCards: count((r) => !r.social),
      services: count((r) => r.service),
      legacy: count((r) => r.legacy),
      emptyOffers: count((r) => r.incomplete),
      weak: count((r) => r.sources.length < 2),
      weakSameLanguage: count(
        (r) => r.sources.filter((s) => pages[s].lang === lang).length < 2,
      ),
    })
  }
  return pages
}
const port = Number(process.env.SEO_PORT || 3112)
async function run() {
  const before =
    process.argv[2] === '--before' ? await inspect(process.argv[3]) : null
  const after = await inspect(port)
  assert.equal(new Set(Object.values(after).map((row) => row.desc)).size, 132)
  if (before) {
    assert.deepEqual(Object.keys(after), Object.keys(before))
    for (const [path, r] of Object.entries(after)) {
      const old = before[path]
      assert.deepEqual(r.stable, old.stable, path)
      assert.equal(r.service, old.service, path)
      if (old.desc.length <= 160) assert.equal(r.desc, old.desc, path)
      assert.ok(
        old.out.every((u) => r.out.includes(u)),
        path,
      )
    }
    if (process.env.SEO_REPORT)
      fs.writeFileSync(
        process.env.SEO_REPORT,
        JSON.stringify({ before, after }),
      )
  }
  for (const [p, r] of Object.entries(after))
    assert.ok(r.sources.filter((s) => after[s].lang === r.lang).length >= 2, p)
  for (const lang of ['sv', 'en']) {
    const resp = await fetch(
      'http://127.0.0.1:' + port + '/social/surveydrone-' + lang + '.png',
      { redirect: 'manual' },
    )
    assert.equal(resp.status, 200)
    assert.equal(resp.headers.get('content-type'), 'image/png')
    const b = Buffer.from(await resp.arrayBuffer())
    assert.equal(b.toString('hex', 0, 8), '89504e470d0a1a0a')
    assert.equal(b.readUInt32BE(16), 1200)
    assert.equal(b.readUInt32BE(20), 630)
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
