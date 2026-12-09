const assert=require('node:assert/strict');
const gate=require('./api/access');
const host='academy.test',origin='https://'+host,email='member@ergovn.com';
const hubEndpoint='/api/auth/hub/roadmap';
process.env.SUPABASE_URL='https://dlfgepzuxmkjkjwyrrsp.supabase.co';
process.env.SUPABASE_PUBLISHABLE_KEY='test-publishable';
const member={id:'user-1',email,email_confirmed_at:'2026-11-04'};
const other={...member,id:'user-2',email:'someone@tfw.space'};
const minute=60_000;
const hour=60*minute;
let now=Date.now(), managed=false, rotations=0, handoffs=[];
Date.now=()=>now;
const providerTokens=new Map([['fixture-other',{user:other,expiresAt:Infinity}]]);
function providerSession(access_token, refresh_token) {
 providerTokens.set(access_token, {user:member,expiresAt:now+hour});
 return {user:member,access_token,expires_in:3600,...(refresh_token?{refresh_token}:{})};
}
global.fetch=async(url,options)=>{
 if(url.endsWith(hubEndpoint)){
  handoffs.push(url);
  assert.equal(options.headers.Authorization,'Bearer '+process.env.ERGO_HUB_ROADMAP_SECRET);
  assert.equal(options.redirect,'error');
  assert.match(JSON.parse(options.body).verifier,/^[A-Za-z0-9_-]{43}$/);
  return Response.json({accessToken:'fixture-other',expires:now+2*hour,userId:other.id});
 }
 assert.ok(url.startsWith(process.env.SUPABASE_URL+'/auth/v1/'));
 if(url.endsWith('/otp')){assert.deepEqual(JSON.parse(options.body),{email,create_user:false});return Response.json({});}
 if(url.endsWith('/verify')){
  assert.equal(JSON.parse(options.body).type,'email');
  return JSON.parse(options.body).token==='123456'
   ?Response.json(providerSession('fixture-token',managed?'fixture-renew-0':''))
   :Response.json({},{status:400});
 }
 if(url.endsWith('/token?grant_type=refresh_token')){
  const input=JSON.parse(options.body);
  assert.equal(input.refresh_token,'fixture-renew-'+rotations);
  rotations++;
  return Response.json(providerSession('fixture-rotated-'+rotations,'fixture-renew-'+rotations));
 }
 const token=options.headers.Authorization?.slice('Bearer '.length);
 const identity=providerTokens.get(token);
 return identity&&identity.expiresAt>now ? Response.json(identity.user) : Response.json({},{status:401});
};
async function request(url,{method='GET',body,cookie,requestOrigin=origin}={}){
 const res={headers:{},setHeader(k,v){this.headers[k]=v;},end(v){this.body=String(v||'');}};
 await gate({url,method,headers:{host,origin:requestOrigin,cookie},body},res);
 return res;
}
(async()=>{
 const cookieHeaders=res=>[].concat(res.headers['Set-Cookie']||[]);
 const cookieHeader=res=>cookieHeaders(res).map(item=>item.split(';')[0]).join('; ');
 const post=(url,body,cookie,requestOrigin)=>request(url,{method:'POST',body,cookie,requestOrigin});
 const login=()=>post('/auth/verify',{email,token:'123456'});
 const signedOut=await request('/#progress');assert.equal(signedOut.statusCode,200);assert.match(signedOut.body,/Sign in with your Ergo work email/);
 assert.equal((await request('/product-content.js')).statusCode,401);
 assert.equal((await request('/auth/send',{method:'POST',body:{email},requestOrigin:'https://other.test'})).statusCode,403);
 assert.equal((await request('/auth/send',{method:'POST',body:{email}})).statusCode,200);
 assert.equal((await request('/auth/verify',{method:'POST',body:{email,token:'000000'}})).statusCode,401);
 const legacy=await login();assert.equal(legacy.statusCode,200);
 assert.match(cookieHeaders(legacy)[0],/^__Host-ergo_academy_session=fixture-token; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=3600$/);
 const cookie=cookieHeaders(legacy)[0].split(';')[0];
 assert.equal((await request('/product-content.js',{cookie})).statusCode,undefined);
 assert.equal((await request('/product-content.js',{cookie:cookie.replace('fixture-token','forged')})).statusCode,401);
 assert.ok(cookieHeaders(await post('/auth/logout',{},cookie)).every(item=>item.endsWith('Max-Age=0')));

 process.env.ERGO_HUB_ROADMAP_SECRET='k'.repeat(43);
 managed=true;
 const entered=await login();
 const firstCookies=cookieHeader(entered);
 assert.equal(cookieHeaders(entered).length,2);
 assert.match(cookieHeaders(entered)[1],/^__Host-ergo_academy_otp=[A-Za-z0-9_-]+; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=7200$/);
 assert.doesNotMatch(firstCookies,/fixture-renew/);
 const page=await request('/',{cookie:firstCookies});
 assert.match(page.body,/auth-activity\.js/);
 const activityScript=await request('/auth-activity.js',{cookie:firstCookies});
 assert.match(activityScript.body,/event\.isTrusted/);
 assert.equal((await post('/auth/activity',{},firstCookies,'https://other.test')).statusCode,403);
 assert.equal((await post('/auth/activity',{},firstCookies.replace('fixture-token','fixture-other'))).statusCode,401);
 providerTokens.get('fixture-token').user={...member,factors:[{status:'verified'}]};
 assert.equal((await post('/auth/activity',{},firstCookies)).statusCode,401);
 assert.equal(rotations,0);
 providerTokens.get('fixture-token').user=member;
 now+=45*minute;
 const activity=await post('/auth/activity',{},firstCookies);
 assert.equal(activity.statusCode,204);
 assert.equal(activity.body,'');
 assert.equal(rotations,0);
 assert.match(cookieHeaders(activity)[1],/Max-Age=7200$/);
 const onlyManaged=cookieHeaders(activity)[1].split(';')[0];
 now+=25*minute;
 assert.equal((await request('/product-content.js',{cookie:onlyManaged})).statusCode,401);
 assert.equal(rotations,0,'assets must not rotate credentials independently');
 const recovered=await request('/',{cookie:onlyManaged});
 assert.match(recovered.body,/auth-activity\.js/);
 assert.equal(rotations,1);
 assert.match(cookieHeaders(recovered)[0],/fixture-rotated-1/);
 assert.match(cookieHeaders(recovered)[1],/Max-Age=5700$/,'passive recovery must retain the last activity deadline');
 now+=61*minute;
 const staleWithActivity=await post('/auth/activity',{},cookieHeaders(recovered)[1].split(';')[0]);
 assert.equal(staleWithActivity.statusCode,204);
 assert.equal(rotations,2);
 assert.match(cookieHeaders(staleWithActivity)[1],/Max-Age=7200$/);
 now+=2*hour;
 const timedOut=await post('/auth/activity',{},cookieHeaders(staleWithActivity)[1].split(';')[0]);
 assert.equal(timedOut.statusCode,401);
 assert.equal(rotations,2,'expired idle state cannot refresh');

 async function handoff(query, expectedOrigin, issuer, maxAge) {
  const started=await request('/auth/hub'+query);
  assert.equal(started.statusCode,303);
  const destination=new URL(started.headers.Location);
  assert.equal(destination.origin,expectedOrigin);
  assert.equal(destination.pathname,hubEndpoint);
  const handshake=cookieHeaders(started)[0].split(';')[0];
  const state=destination.searchParams.get('state');
  assert.match(handshake,new RegExp('\\.'+issuer+'$'));
  const callback='/auth/hub/callback?state='+state+'&code='+'x'.repeat(150);
  const before=handoffs.length;
  const tampered=await request(callback,{cookie:handshake.replace(new RegExp(issuer+'$'),'https://other.test')});
  assert.equal(tampered.statusCode,303);
  assert.equal(handoffs.length,before);
  const finished=await request(callback,{cookie:handshake});
  assert.equal(handoffs.at(-1),expectedOrigin+hubEndpoint);
  assert.equal(finished.headers.Location,'https://ergoers-training-roadmap.vercel.app/');
  assert.match(cookieHeaders(finished)[1],new RegExp('Max-Age='+maxAge+'$'));
  assert.match(cookieHeaders(finished)[2],/^__Host-ergo_academy_otp=;.*Max-Age=0$/);
  if(issuer==='legacy'){
   await request(callback,{cookie:handshake.replace(/\.legacy$/,'')});
   assert.equal(handoffs.at(-1),expectedOrigin+hubEndpoint);
  }
 }
 await handoff('', 'https://ergovn-po-system.vercel.app','legacy',3600);
 await handoff('?from=hub', 'https://ergovn-hub.vercel.app','canonical',7200);
 console.log('PASS: guarded Roadmap OTP, verified 2h idle, safe foreground rotation, and bound canonical/legacy Hub handoffs.');
})().catch(error=>{console.error(error);process.exitCode=1;});
