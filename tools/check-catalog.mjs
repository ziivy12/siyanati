// يفحص دليل السيارات: node tools/check-catalog.mjs
import {MAKES,engine,engineName,BODY} from '../js/catalog.js';let m=0,v=0,bad=0;const err=(...a)=>{bad++;console.log('خطأ',...a)};
for(const k of MAKES){const ids=new Set();for(const d of k.models){m++;if(ids.has(d.id))err('مكرر',k.id,d.id);ids.add(d.id);if(!BODY[d.body])err('هيكل',k.id,d.en,d.body);if(!d.gens.length)err('بلا أجيال',d.en);let p=0;
  for(const g of d.gens){if(!(g.from<=g.to&&g.from>=2000&&g.to<=2026))err('سنوات',k.id,d.en,g.from,g.to);if(g.from<=p&&!['Patrol','Macan'].includes(d.en))err('تداخل',k.id,d.en,g.from);p=g.to;
    for(const s of g.engines){v++;const e=engine(s),known=/^(\d\.\d|[IVHW]\d+|[TDHPEcadmfrwx]|\d+W-\d+|tb|p\d+)$/;for(const t of s.trim().split(/\s+/))if(!known.test(t))err('رمز',k.id,d.en,s,t);if(e.fuel!=='ev'&&(!e.disp||!e.cyl))err('محرك',k.id,d.en,s);if(!engineName(e))err('اسم',s)}}}}
console.log(MAKES.length,'شركة،',m,'طرازًا،',v,'محركًا،',bad,'خطأ');
