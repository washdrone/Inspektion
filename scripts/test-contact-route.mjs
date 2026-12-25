import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const servicesFile = new URL('../src/lib/contact-services.ts', import.meta.url)
const mailerFile = new URL('../src/lib/mailer.ts', import.meta.url)
const routeFile = new URL('../src/app/api/kontakt/route.ts', import.meta.url)
function loadTs(file, overrides = {}) {
  const compiled = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText
  const exports = {}
  const context = { exports, require: name => name === '@/lib/contact-services' ? loadTs(servicesFile) : name === '@/lib/mailer' ? loadTs(mailerFile, overrides) : name === 'nodemailer' ? (overrides.nodemailer ?? require(name)) : require(name), crypto, AbortSignal, process: { env: {} }, console: { error() {} }, fetch: () => { throw new Error('Unexpected network call') }, ...overrides }
  vm.runInNewContext(compiled, context)
  return exports
}
const valid = { name: 'Test <namn>', company: 'Test & organisation', email: 'test@example.invalid', service: 'volymberakning', message: 'Test only', website: '' }
const request = body => ({ json: async () => body })

test('missing delivery configuration returns failure rather than false success', async () => {
  const route = loadTs(routeFile)
  assert.equal((await route.POST(request(valid))).status, 502)
})
test('invalid types, whitespace-only names and unknown service are rejected', async () => {
  const route = loadTs(routeFile)
  for (const body of [null, [], { ...valid, name: {} }, { ...valid, name: ' ' }, { ...valid, service: 'invalid' }, { ...valid, email: 'not-an-email' }, { ...valid, company: 'Test\r\nInjected' }, { ...valid, message: 'x'.repeat(5001) }]) {
    assert.equal((await route.POST(request(body))).status, 400)
  }
})
test('honeypot never contacts the delivery provider', async () => {
  const route = loadTs(routeFile)
  assert.equal((await route.POST(request({ ...valid, website: 'bot' }))).status, 200)
})
test('provider acceptance returns success and content is escaped', async () => {
  let calls = 0
  const route = loadTs(routeFile, { process: { env: { RESEND_API_KEY: 'test-only-not-real' } }, fetch: async (url, options) => {
    calls++
    assert.equal(url, 'https://api.resend.com/emails')
    const data = JSON.parse(options.body)
    assert.equal(data.reply_to, valid.email)
    assert.ok(data.html.includes('Test &lt;namn&gt;'))
    assert.ok(data.html.includes('Test &amp; organisation'))
    return { ok: true }
  } })
  assert.equal((await route.POST(request(valid))).status, 200)
  assert.equal(calls, 1)
})
test('provider rejection never produces a success response or logs contact content', async () => {
  const logs = []
  const route = loadTs(routeFile, { process: { env: { RESEND_API_KEY: 'test-only-not-real' } }, console: { error: (...args) => logs.push(args) }, fetch: async () => ({ ok: false, status: 429 }) })
  assert.equal((await route.POST(request(valid))).status, 502)
  assert.ok(!JSON.stringify(logs).includes(valid.email))
})

const smtp = { SMTP_HOST: 'smtp.example.invalid', SMTP_USER: 'info@surveydrone.se', SMTP_PASS: 'test-only' }
const storeEnv = { LEAD_STORE_URL: 'https://store.example.invalid', LEAD_STORE_APIKEY: 'test-only', LEAD_STORE_KEY: 'test-only' }
const mailerStub = sendMail => ({ __esModule: true, default: { createTransport: options => ({ sendMail: message => sendMail(message, options) }) } })
test('own mailbox is used before Resend, with encryption and reply to the customer', async () => {
  const sent = []
  const route = loadTs(routeFile, { process: { env: { ...smtp, RESEND_API_KEY: 'test-only' } }, nodemailer: mailerStub(async (message, options) => { sent.push({ message, options }) }) })
  assert.equal((await route.POST(request(valid))).status, 200)
  assert.equal(sent.length, 1)
  assert.equal(sent[0].options.requireTLS, true)
  assert.equal(sent[0].message.from.address, 'info@surveydrone.se')
  assert.equal(sent[0].message.replyTo, valid.email)
})
test('failed mail with a saved enquiry is not lost, and the failure is recorded', async () => {
  const calls = [], logs = []
  const route = loadTs(routeFile, { process: { env: { ...smtp, ...storeEnv } }, console: { error: (...a) => logs.push(a) }, nodemailer: mailerStub(async () => { throw Object.assign(new Error('535 ' + valid.email), { code: 'EAUTH' }) }), fetch: async (url, options) => { calls.push([url, JSON.parse(options.body)]); return { ok: true, json: async () => true } } })
  assert.equal((await route.POST(request(valid))).status, 200)
  assert.equal(calls.length, 2)
  assert.equal(calls[0][1].p_uppgifter.epost, valid.email)
  assert.deepEqual([calls[1][1].p_mejlad, calls[1][1].p_fel], [false, 'EAUTH'])
  assert.ok(!JSON.stringify(logs).includes(valid.email))
})
test('failed mail and failed storage returns failure', async () => {
  const route = loadTs(routeFile, { process: { env: { ...smtp, ...storeEnv } }, nodemailer: mailerStub(async () => { throw new Error('x') }), fetch: async () => ({ ok: false, status: 500 }) })
  assert.equal((await route.POST(request(valid))).status, 502)
})
test('storage outage never stops the mail', async () => {
  const route = loadTs(routeFile, { process: { env: { ...smtp, ...storeEnv } }, nodemailer: mailerStub(async () => {}), fetch: async () => { throw new Error('timeout') } })
  assert.equal((await route.POST(request(valid))).status, 200)
})
