const fs = require('node:fs/promises');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const handleHub = require('./hub-auth.cjs');
const {hasManagedSessions, idleMs, managedCookies, parseCookies, readManagedSession, refreshFromResponse,
 renewalCookie, renewBeforeMs, tokenKey} = require('./otp-session.cjs');
const project='https://dlfgepzuxmkjkjwyrrsp.supabase.co';
const allowed = email => typeof email === 'string' && email.length<=254 && /^[^\s@]+@(ergovn\.com|tfw\.space)$/i.test(email);
const root = path.resolve(__dirname, '../web');
const cookieName='__Host-ergo_academy_session';
function authorized(user){return !!(user?.id&&user.email_confirmed_at&&allowed(user.email)&&!(user.banned_until&&Date.parse(user.banned_until)>Date.now())&&!user.factors?.some(f=>f.status==='verified'));}
function sessionCookie(token,age){return cookieName+'='+encodeURIComponent(token)+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+age;}
function page(ready) {
 return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ergovn Roadmap</title>
<style>
:root{color-scheme:light;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1b3028;background:#f5f8f6}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 50% 5%,#dfefe5,transparent 58%),#f5f8f6}
main{display:grid;place-items:center;min-height:100svh;padding:24px}
.signin{width:min(100%,430px);padding:clamp(24px,7vw,42px);background:#fff;border:1px solid #d4e3db;border-radius:15px;box-shadow:0 16px 46px #15392d12}
.shield{display:grid;place-items:center;width:50px;height:50px;margin-bottom:18px;border-radius:12px;color:#234b3b;background:#e7f3eb}
h1{margin:0;color:#234b3b;font-size:clamp(25px,6vw,32px);line-height:1.15;letter-spacing:-.025em}
p{margin:8px 0 0;color:#52675d;font-size:14px;line-height:1.55;overflow-wrap:anywhere}
form{display:grid;gap:8px;margin-top:24px}
label{font-size:14px;font-weight:600}
.field{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 13px;border:1px solid #b8ccbf;border-radius:9px;color:#234b3b}
.field:focus-within{outline:3px solid #59a68c;outline-offset:2px}
.field svg{flex:none}
input,button{font:inherit}
input{width:100%;min-width:0;padding:10px 0;border:0;color:#1b3028;background:transparent;outline:none}
#code{font-variant-numeric:tabular-nums;letter-spacing:.12em}
#code::placeholder{letter-spacing:normal}
button{cursor:pointer}
button:disabled{cursor:default;opacity:.55}
.primary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:47px;margin-top:9px;padding:10px 14px;border:0;border-radius:9px;background:#234b3b;color:#fff;font-weight:650}
.primary:hover:not(:disabled){background:#193c2e}
.actions,.workspace-links{display:flex;flex-wrap:wrap;gap:8px 16px}
.actions{justify-content:space-between;margin-top:8px}
.text,.workspace-links a{padding:3px 0;border:0;border-radius:3px;background:none;color:#234b3b;text-decoration:underline;text-underline-offset:3px;font-size:14px;font-weight:600}
.workspace-links{margin-top:20px;padding-top:12px;border-top:1px solid #e0ebe4}
.workspace-links a{font-size:13px}
button:focus-visible,a:focus-visible{outline:3px solid #59a68c;outline-offset:3px}
.notice{padding:10px 12px;border-radius:8px;background:#fff5df;color:#694b15}
.error{color:#a02c25}
#message:empty{display:none}
[hidden]{display:none!important}
main{min-height:calc(100svh - 60px)}
.primary{background:var(--ergo-green)}
.primary:hover:not(:disabled){background:var(--ergo-green-hover)}
</style>
<style>${readFileSync(path.join(root,'ergo-ui.css'),'utf8')}</style>
</head>
<body>
<header class="ergo-site-header">
 <div class="ergo-identity"><a class="ergo-hub-link" href="https://ergovn-hub.vercel.app/"><span class="ergo-mark" aria-hidden="true">E</span><span>Ergo Hub</span></a><span class="ergo-app-name">Ergovn Roadmap</span></div>
 <div class="ergo-site-controls"><div class="ergo-languages" role="group" aria-label="Ngôn ngữ" data-ergo-aria-label="Language"><button type="button" lang="vi" aria-label="Tiếng Việt" data-ergo-lang="vi" aria-pressed="true">VI</button><button type="button" lang="en" aria-label="English" data-ergo-lang="en" aria-pressed="false">EN</button></div>
 </div>
</header>
<main>
 <section class="signin" aria-labelledby="title">
  <div class="shield" aria-hidden="true">
   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.3-2.7a1 1 0 0 1 1.4 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
  </div>
  <h1 id="title">Ergovn Roadmap</h1>
  <p id="intro"><span data-ergo-text="Sign in with your Ergo work email.">Đăng nhập bằng email công ty Ergo.</span></p>
  ${ready ? '' : '<p class="notice"><span data-ergo-text="Email sign-in is unavailable while setup is completed.">Đăng nhập bằng email đang được thiết lập.</span></p>'}
  <form id="emailForm">
   <label for="email"><span data-ergo-text="Company email">Email công ty</span></label>
   <div class="field">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
    <input id="email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required placeholder="name@ergovn.com" maxlength="254">
   </div>
   <button id="send" class="primary" type="submit" ${ready ? '' : 'disabled'}><span data-ergo-text="Send sign-in code">Gửi mã đăng nhập</span> <span aria-hidden="true">→</span></button>
   <div class="actions"><button id="existing" class="text" type="button" ${ready ? '' : 'disabled'}><span data-ergo-text="I already have a code">Tôi đã có mã</span></button></div>
  </form>
  <form id="codeForm" hidden>
   <p id="address"></p>
   <label for="code"><span data-ergo-text="Email code">Mã xác thực</span></label>
   <div class="field">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="8" r="5"/><path d="m12.5 11.5-8 8H2v-3l8-8m-3 8 2 2"/></svg>
    <input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" minlength="6" maxlength="10" required placeholder="Nhập mã từ email" data-ergo-placeholder="Enter code from your email">
   </div>
   <button id="verify" class="primary" type="submit"><span data-ergo-text="Sign in">Đăng nhập</span> <span aria-hidden="true">→</span></button>
   <div class="actions">
    <button id="change" class="text" type="button"><span data-ergo-text="Change email">Đổi email</span></button>
    <button id="resend" class="text" type="button"><span data-ergo-text="Send a new code">Gửi mã mới</span></button>
   </div>
  </form>
  <p id="message" role="status" aria-live="polite"></p>
  <nav class="workspace-links" aria-label="Ứng dụng Ergo" data-ergo-aria-label="Ergo workspaces">
   <a href="https://ergovn-pm-system.vercel.app/#projects">Ergovn PMs</a>
   <a href="https://ergovn-po-system.vercel.app/team/workspace">Ergovn POs</a>
  </nav>
 </section>
</main>
<script>${readFileSync(path.join(root,'ergo-ui.js'),'utf8')}</script>
<script>
const element = id => document.getElementById(id);
const emailForm = element('emailForm'), codeForm = element('codeForm');
const email = element('email'), code = element('code'), message = element('message');
const send = element('send'), existing = element('existing'), verify = element('verify');
const change = element('change'), resend = element('resend');
let selected = '';
let busy = false;

function showMessage(text, isError = false) {
 message.classList.toggle('error', isError);
 message.setAttribute('data-ergo-text',text);
 message.textContent = ErgoRoadmapUI.translate(text);
}

function readEmail() {
 const value = email.value.trim().toLowerCase();
 if (!/^[^\\s@]+@(ergovn\\.com|tfw\\.space)$/.test(value)) {
  showMessage('Use your @ergovn.com or @tfw.space email.', true);
  email.focus();
  return '';
 }
 return value;
}

function showCode(address) {
 selected = address;
 emailForm.hidden = true;
 codeForm.hidden = false;
 element('intro').setAttribute('data-ergo-text','Enter the code sent to your company email.');
 element('intro').textContent = ErgoRoadmapUI.translate('Enter the code sent to your company email.');
 element('address').textContent = address;
 code.value = '';
 code.focus();
}

function setBusy(value) {
 busy = value;
 for (const button of [send, existing, verify, change, resend]) button.disabled = value;
}

async function post(url, data) {
 const response = await fetch(url, {
  method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data),
 });
 const body = await response.json().catch(() => null);
 if (!response.ok) throw Error(body?.error || 'Please try again.');
}

async function requestCode(address) {
 if (!address || busy) return;
 setBusy(true);
 showMessage('Sending your code…');
 try {
  await post('/auth/send', {email: address});
  showCode(address);
  showMessage('Check your inbox for the sign-in code.');
 } catch (error) {
  showMessage(error instanceof TypeError ? 'Could not send a code. Please try again.' : error.message, true);
 } finally {
  setBusy(false);
 }
}

emailForm.onsubmit = event => {
 event.preventDefault();
 if (!send.disabled) void requestCode(readEmail());
};
existing.onclick = () => {
 if (busy || existing.disabled) return;
 const address = readEmail();
 if (address) {
  showCode(address);
  showMessage('');
 }
};
resend.onclick = () => { void requestCode(selected); };
change.onclick = () => {
 if (busy) return;
 emailForm.hidden = false;
 codeForm.hidden = true;
 element('intro').setAttribute('data-ergo-text','Sign in with your Ergo work email.');
 element('intro').textContent = ErgoRoadmapUI.translate('Sign in with your Ergo work email.');
 selected = '';
 code.value = '';
 showMessage('');
 email.focus();
};
codeForm.onsubmit = async event => {
 event.preventDefault();
 if (busy || !selected) return;
 setBusy(true);
 showMessage('Signing in…');
 try {
  await post('/auth/verify', {email: selected, token: code.value.trim()});
  location.reload();
 } catch (error) {
  showMessage(error instanceof TypeError ? 'Could not verify the code. Please try again.' : error.message, true);
  setBusy(false);
 }
};
</script>
</body>
</html>`;
}
function json(res,status,data){res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data));}
async function auth(endpoint,body,token){const base=project;const key=process.env.SUPABASE_PUBLISHABLE_KEY;const r=await fetch(base+'/auth/v1/'+endpoint,{method:body?'POST':'GET',headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});return {ok:r.ok,status:r.status,data:await r.json()};}

const rotations = new Map();

async function renewAccess(managed) {
 const key = tokenKey(managed.refreshToken);
 let operation = rotations.get(key);
 if (!operation) {
  operation = auth('token?grant_type=refresh_token', {refresh_token:managed.refreshToken})
   .then(async result => {
    if (!result.ok || typeof result.data?.access_token !== 'string') return null;
    const access = await auth('user',null,result.data.access_token);
    return access.ok && authorized(access.data) ? {data:result.data,user:access.data} : null;
   }).catch(() => null).finally(() => rotations.delete(key));
  rotations.set(key,operation);
 }
 const next = await operation;
 if (!next || next.user.id !== managed.userId || managed.idleUntil <= Date.now()) return null;
 const state = refreshFromResponse(next.data, managed.userId, managed.idleUntil);
 return state ? {token:next.data.access_token,user:next.user,managed:state,rotated:true} : null;
}

async function authenticatedSession(cookies, {recover, activity = false}) {
 let managed = readManagedSession(cookies);
 let current = null;
 if (cookies.has(cookieName)) {
  try {
   const token = decodeURIComponent(cookies.get(cookieName));
   if (!token || token.length > 12000) return null;
   if (managed && managed.tokenKey !== tokenKey(token)) managed = null;
   const result = await auth('user',null,token);
   if (result.ok) {
    if (!authorized(result.data)) return null;
    if (managed && result.data.id !== managed.userId) managed = null;
    current = {token,user:result.data,managed};
    if (!activity || !managed || managed.accessExpiresAt > Date.now() + renewBeforeMs) return current;
   } else if (result.status !== 401) return null;
  } catch {
   return null;
  }
 }
 return recover && managed ? await renewAccess(managed) || current : current;
}

async function handler(req,res){
res.setHeader('Cache-Control','private, no-store, max-age=0');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','same-origin');
const ready=process.env.SUPABASE_URL===project&&!!process.env.SUPABASE_PUBLISHABLE_KEY;
let url,pathname;try{url=new URL(req.url,'https://academy.invalid');pathname=decodeURIComponent(url.pathname);}catch{return json(res,400,{error:'Invalid path.'});}
if (pathname === '/auth/hub' || pathname === '/auth/hub/callback') {
 return handleHub(req,res,url,async (token,id)=>{
  if (!ready) return false;
  const result=await auth('user',null,token);
  return result.ok&&result.data?.id===id&&authorized(result.data);
 },sessionCookie,renewalCookie('',0));
}
if(req.method==='POST'){
 const origin=req.headers.origin;const host=req.headers.host;
 if(!origin||origin!=='https://'+host&&!(process.env.NODE_ENV==='test'&&origin==='http://'+host))return json(res,403,{error:'Request not allowed.'});
 if(pathname==='/auth/logout'){res.setHeader('Set-Cookie',[sessionCookie('',0),renewalCookie('',0)]);return json(res,200,{ok:true});}
 if(!['/auth/send','/auth/verify','/auth/activity'].includes(pathname))return json(res,404,{error:'Not found.'});
 if(!ready)return json(res,503,{error:'Email sign-in setup is not complete yet.'});
 if(pathname==='/auth/activity'){
  const session=await authenticatedSession(parseCookies(req.headers.cookie),{recover:true,activity:true});
  if(!session?.managed)return json(res,401,{error:'Sign in to renew your Roadmap session.'});
  const renewed=managedCookies({...session.managed,idleUntil:Date.now()+idleMs},session.token,sessionCookie);
  if(!renewed)return json(res,503,{error:'Session renewal is temporarily unavailable.'});
  res.setHeader('Set-Cookie',renewed);
  res.statusCode=204;
  return res.end();
 }
 let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);}catch{return json(res,400,{error:'Invalid request.'});}
 const email=typeof body?.email==='string'?body.email.trim().toLowerCase():'';if(email.length>254||!allowed(email))return json(res,403,{error:'Use your @ergovn.com or @tfw.space email.'});
 try{
 if(pathname==='/auth/send'){const r=await auth('otp',{email,create_user:false});return json(res,r.ok?200:r.status===429?429:400,r.ok?{ok:true}:{error:'Could not send a code. Please wait a minute and try again.'});}
 const token=String(body?.token||'');if(!/^\d{6,10}$/.test(token))return json(res,400,{error:'Enter the code from your email.'});
 const r=await auth('verify',{email,token,type:'email'});const u=r.data?.user;
 if(!r.ok||typeof r.data?.access_token!=='string'||!authorized(u)||u.email.toLowerCase()!==email||!Number.isFinite(r.data.expires_in)||r.data.expires_in<=0)return json(res,401,{error:'Code invalid or expired. Request a new code.'});
 const managed=hasManagedSessions()?refreshFromResponse(r.data,u.id,Date.now()+idleMs):null;
 const cookies=managed&&managedCookies(managed,r.data.access_token,sessionCookie);
 res.setHeader('Set-Cookie',cookies||[sessionCookie(r.data.access_token,Math.min(r.data.expires_in,3600)),renewalCookie('',0)]);
 return json(res,200,{ok:true});
 }catch{return json(res,503,{error:'Sign-in is temporarily unavailable. Please try again.'});}
}
if(!['GET','HEAD'].includes(req.method)){res.setHeader('Allow','GET, HEAD, POST');return json(res,405,{error:'Method not allowed.'});}
if(pathname.startsWith('/auth/'))return json(res,404,{error:'Not found.'});
const documentRequest=pathname==='/'||pathname.endsWith('.html');
const session=ready?await authenticatedSession(parseCookies(req.headers.cookie),{recover:req.method==='GET'&&documentRequest}):null;
const user=session?.user;
if(session?.rotated){
 const cookies=managedCookies(session.managed,session.token,sessionCookie);
 if(cookies)res.setHeader('Set-Cookie',cookies);
}
if(!user&&pathname!=='/'&&!pathname.endsWith('.html'))return json(res,401,{error:'Sign in to access academy resources.'});
if(!user){res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");res.statusCode=200;return res.end(req.method==='HEAD'?'':page(ready));}
if(pathname.includes('\\')||pathname.split('/').some(p=>p.startsWith('.')))return json(res,404,{error:'Not found.'});
const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep))return json(res,404,{error:'Not found.'});
try{let data=await fs.readFile(file);const ext=path.extname(file);const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf'};res.setHeader('Content-Type',types[ext]||'application/octet-stream');if(ext==='.html'){data=data.toString().replace('<div class="ergo-account-links" data-roadmap-account></div>',`<div class="ergo-account-links" data-roadmap-account><a href="https://ergovn-pm-system.vercel.app/#projects">Ergovn PMs</a><a href="https://ergovn-po-system.vercel.app/team/workspace">Ergovn POs</a><button type="button" onclick="fetch('/auth/logout',{method:'POST'}).then(response=>{if(response.ok)location.reload()})"><span data-ergo-text="Sign out">Đăng xuất</span></button></div>`).replace('</body>',`${session?.managed?'<script src="/auth-activity.js" defer></script>':''}</body>`);}return res.end(req.method==='HEAD'?'':data);}catch{return json(res,404,{error:'Not found.'});}
}
module.exports=handler;
module.exports.allowed=allowed;
module.exports.page=page;

