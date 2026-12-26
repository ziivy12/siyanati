// الحفظ: في المتصفح للزائر، وفي قاعدة البيانات لصاحب الحساب. كل مستخدم يرى صفوفه فقط (RLS).
const URL_='https://ndivzngrcfqasrrnbqpc.supabase.co',KEY='sb_publishable_MTvYpnPzklb7ZXlTWj15VA_6vOChQQ0';
const LS='siyanati.v1',SS='siyanati.session';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
export const uid=()=>crypto.randomUUID?.()||'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16));
export class Err extends Error{constructor(c,s){super(c);this.code=c;this.status=s}}
let ses=read(SS,null),busy=null;export const user=()=>ses?.user||null;
async function call(path,{method='GET',body,auth=true,headers={}}={}){let r;const h={apikey:KEY,...headers};if(body!==undefined)h['Content-Type']='application/json';if(auth){const t=await token();h.Authorization='Bearer '+t}
  try{r=await fetch(URL_+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout?.(20000)})}catch{throw new Err('net',0)}
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}if(!r.ok){if(j?.message==='limit_cars'||j?.message==='limit_log')throw new Err(j.message,r.status);if(r.status===401&&auth){keep(null);throw new Err('auth',401)}throw new Err(j?.error_code||j?.code||j?.msg||j?.message||'http',r.status)}return j}
function keep(s){ses=s?{access_token:s.access_token,refresh_token:s.refresh_token,exp:Date.now()+(s.expires_in-60)*1000,user:{id:s.user.id,email:s.user.email}}:null;write(SS,ses)}
async function token(){if(!ses)throw new Err('auth',401);if(Date.now()<ses.exp)return ses.access_token;
  busy??=call('/auth/v1/token?grant_type=refresh_token',{method:'POST',auth:false,body:{refresh_token:ses.refresh_token}}).then(keep,e=>{if(e.status>=400&&e.status<500){keep(null);throw new Err('auth',401)}throw e}).finally(()=>busy=null);await busy;return ses.access_token}
export async function signIn(email,password){keep(await call('/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:{email:email.trim().toLowerCase(),password}}))}
// يعيد true إذا دخل المستخدم مباشرة، وfalse إذا كان عليه تأكيد بريده أولًا
export async function signUp(email,password){const r=await call('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),{method:'POST',auth:false,body:{email:email.trim().toLowerCase(),password}});if(r?.access_token){keep(r);return true}if(r?.identities&&!r.identities.length)throw new Err('user_already_exists',409);return false}
export const forgot=email=>call('/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{method:'POST',auth:false,body:{email:email.trim().toLowerCase()}});
export const setPassword=password=>call('/auth/v1/user',{method:'PUT',body:{password}});
export async function signOut(){try{await call('/auth/v1/logout?scope=local',{method:'POST'})}catch{}keep(null)}
// روابط البريد (تأكيد الحساب أو استعادة كلمة المرور) تعود بالجلسة بعد #
export async function fromLink(){const h=new URLSearchParams(location.hash.slice(1));if(h.get('error_description')){history.replaceState(null,'',location.pathname);return'error'}const a=h.get('access_token');if(!a)return null;history.replaceState(null,'',location.pathname);
  let u;try{const r=await fetch(URL_+'/auth/v1/user',{headers:{apikey:KEY,Authorization:'Bearer '+a}});if(!r.ok)return'error';u=await r.json()}catch{return'error'}keep({access_token:a,refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600,user:u});return h.get('type')||'signup'}
// ---- البيانات: {cars:[{id,...}], log:[{id,car,act,items,km,day,shop,cost,note}], checks:{[car]:{[month]:[]}}}
const blank=()=>({cars:[],log:[],checks:{}});export let db=blank();const local=()=>!ses;const T='/rest/v1/siyana_',min={Prefer:'return=minimal'};
const persist=()=>{if(local()){if(!write(LS,db))throw new Err('full',0)}else write(LS+'.cache',{u:ses.user.id,db})};
const toLog=r=>({id:r.id,car:r.car_id,act:r.act,items:r.items,km:r.km,day:r.day||'',shop:r.shop,cost:+r.cost,note:r.note}),fromLog=e=>({id:e.id,car_id:e.car,act:e.act,items:e.items,km:e.km,day:e.day||null,shop:e.shop||'',cost:e.cost||0,note:e.note||''});
export async function load(){if(local()){db={...blank(),...read(LS,{})};return'local'}
  const c=read(LS+'.cache',null);if(c?.u===ses.user.id)db=c.db;
  try{const[a,b,d]=await Promise.all([call(T+'cars?select=id,data&order=created_at'),call(T+'log?select=*&order=km.desc&limit=5000'),call(T+'checks?select=car_id,month,keys')]);const n=blank();n.cars=a.map(x=>({...x.data,id:x.id}));n.log=b.map(toLog);for(const x of d)(n.checks[x.car_id]??={})[x.month]=x.keys;db=n;persist();return'cloud'}catch(e){if(e.code==='auth'){db={...blank(),...read(LS,{})};throw e}if(c?.u===ses?.user.id)return'offline';throw e}}
export async function saveCar(c){const{id,...data}=c;if(!local())await call(T+'cars?on_conflict=id',{method:'POST',body:{id,user_id:ses.user.id,data},headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});const i=db.cars.findIndex(x=>x.id===id);i<0?db.cars.push(c):db.cars[i]=c;persist()}
export async function removeCar(id){if(!local())await call(T+'cars?id=eq.'+id,{method:'DELETE',headers:min});db.cars=db.cars.filter(c=>c.id!==id);db.log=db.log.filter(e=>e.car!==id);delete db.checks[id];persist()}
export async function saveLog(e){if(!local())await call(T+'log?on_conflict=id',{method:'POST',body:{...fromLog(e),user_id:ses.user.id},headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});const i=db.log.findIndex(x=>x.id===e.id);i<0?db.log.push(e):db.log[i]=e;persist()}
export async function removeLog(id){if(!local())await call(T+'log?id=eq.'+id,{method:'DELETE',headers:min});db.log=db.log.filter(e=>e.id!==id);persist()}
export async function saveChecks(car,month,keys){if(!local())await call(T+'checks?on_conflict=car_id,month',{method:'POST',body:{car_id:car,month,keys,user_id:ses.user.id},headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});(db.checks[car]??={})[month]=keys;persist()}
// ينقل سيارات الزائر إلى حسابه بعد الدخول. يُحذف من المتصفح ما نُقل فقط.
export async function adopt(){const g=read(LS,null);if(!ses||!g?.cars?.length)return 0;let n=0;for(const c of[...g.cars]){const id=uid(),{id:old,...data}=c;await call(T+'cars',{method:'POST',body:{id,user_id:ses.user.id,data},headers:min});const rows=g.log.filter(e=>e.car===old).map(e=>({...fromLog(e),id:uid(),car_id:id,user_id:ses.user.id}));if(rows.length)await call(T+'log',{method:'POST',body:rows,headers:min});
    const ch=Object.entries(g.checks?.[old]||{}).map(([month,keys])=>({car_id:id,month,keys,user_id:ses.user.id}));if(ch.length)await call(T+'checks',{method:'POST',body:ch,headers:min});g.cars=g.cars.filter(x=>x.id!==old);g.log=g.log.filter(e=>e.car!==old);delete g.checks?.[old];write(LS,g);n++}write(LS,null);return n}
export const guestCars=()=>read(LS,null)?.cars?.length||0;
export async function wipe(){if(!local())await call(T+'cars?user_id=eq.'+ses.user.id,{method:'DELETE',headers:min});db=blank();persist()}
export const pref=(k,v)=>{const p=read('siyanati.pref',{});if(v===undefined)return p[k];p[k]=v;write('siyanati.pref',p)};
