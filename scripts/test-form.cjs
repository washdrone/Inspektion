const assert=require('node:assert/strict')
let sent=0,ok=true
global.fetch=async (url,options)=>{assert.equal(url,'https://api.resend.com/emails');assert.ok(JSON.stringify(JSON.parse(options.body).to).includes('info@surveydrone.se'));sent++;return new Response('{}',{status:ok?200:502})}
delete process.env.CONTACT_EMAIL
const {POST}=require('../.next/server/app/api/kontakt/route.js').routeModule.userland
async function test(){
const sample={name:'Test',company:'Test',email:'test@example.org',service:'takinspektion',message:'Test'}
async function check(body,status,count){const r=await POST({json:async()=>({...sample,...body})});assert.equal(r.status,status);assert.equal(sent,count)}
delete process.env.RESEND_API_KEY
await check({},503,0)
process.env.RESEND_API_KEY='mock'
await check({email:'bad'},400,0)
await check({website:'spam'},200,0)
await check({service:'bad'},400,0)
await check({name:''},400,0)
await check({},200,1)
await check({service:'roof-inspection'},200,2)
ok=false
await check({},500,3)
console.log('8 tests OK, simulated delivery only')}
test().catch(e=>{console.error(e);process.exitCode=1})
