// اختبارات محرك الحساب: node tools/test-plan.mjs
import assert from 'node:assert/strict';import {MAKES,engine} from '../js/catalog.js';import {itemsFor,status,overview,stops,interval,ITEMS} from '../js/plan.js';import {ICONS} from '../js/icons.js';
const e=engine('2.5 I4 c 0W-20 p169'),car={engine:e,odo:183000,unit:'km',usage:'hard'},oil=[{act:'r',items:['oil'],km:180000,day:''}],I=k=>itemsFor(car.engine).find(i=>i.k===k);
assert.equal(e.trans,'cvt');assert.equal(e.plugKm,169000);assert.equal(status(car,oil,I('oil')).due,185000);assert.equal(status(car,oil,I('oil')).c,'ok');assert.equal(status(car,oil,I('gear')).none,true);
let g=[...oil,{act:'r',items:['gear'],km:183000,day:'2026-12-26'}];assert.equal(status(car,g,I('gear')).due,188000,'التكرار بعد 5,000');g=[...g,{act:'r',items:['gear'],km:188000,day:''}];assert.equal(status({...car,odo:188000},g,I('gear')).due,228000);
assert.equal(status({...car,odo:185000},oil,I('oil')).c,'late');assert.equal(status({...car,odo:184200},oil,I('oil')).c,'soon');
assert.equal(status(car,[{act:'r',items:['bfluid'],km:182000,day:'2024-01-01'}],I('bfluid'),new Date(2026,11,26)).by,'time');
const nw={engine:e,odo:3000,unit:'km',usage:'normal'};assert.equal(overview(nw,[]).late.length,0,'سيارة جديدة لا شيء متأخر');
const ev={engine:engine('E w'),odo:50000,unit:'km',usage:'normal'},K=itemsFor(ev.engine).map(i=>i.k);for(const k of['oil','plug','afilt','belt','pcv','mount','turbo','tbelt','ffilt'])assert(!K.includes(k),'كهربائية بلا '+k);assert(K.includes('hv'));
const di=itemsFor(engine('2.8 I4 T D a x tb')).map(i=>i.k);for(const k of['ffilt','transfer','diff','tbelt','turbo'])assert(di.includes(k),k);assert.equal(di.filter(k=>k==='plug').length,1);
assert.equal(interval({...car,unit:'mi'},I('oil')).km,3100);assert.equal(interval({...car,over:{oil:{km:7000}}},I('oil')).km,7000);
const s=stops(car,oil);assert.equal(s[0].km,185000);assert(s.every((x,i)=>!i||x.km>s[i-1].km));assert(s.every(x=>x.items.length));
let n=0;for(const m of MAKES)for(const d of m.models)for(const y of d.gens)for(const r of y.engines){const en=engine(r),it=itemsFor(en);assert.equal(new Set(it.map(i=>i.k)).size,it.length,'مفتاح مكرر '+r);for(const i of it){assert(ICONS[i.k],i.k);const[a,b]=i.km(en);assert(a>=b&&b>0,i.k+r);if(i.sp)assert(!/undefined|null/.test(i.sp(en)),r)}overview({engine:en,odo:120000,unit:'km',usage:'hard'},[]);n++}
console.log('نجحت الاختبارات،',n,'محركًا،',ITEMS.length,'بندًا');
