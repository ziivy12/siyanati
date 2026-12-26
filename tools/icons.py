# يولّد js/icons.js من أيقونات ملف الصيانة مع إضافات الموقع:  python tools/icons.py
import sys,json,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));src=os.path.join(os.path.dirname(root),'car-maintenance','source')
sys.path.insert(0,src);sys.dont_write_bytecode=True;os.chdir(src);import make;os.chdir(root)
I=dict(make.I)
I.update(
 ffilt='<path d="M8 3h8v3H8zM6.5 6h11v11.5a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3zM6.5 10h11M12 13v4M10 15.2l2 2 2-2M18 4.5h3"/>',
 diff='<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.7"/><path d="M1.5 12H7M17 12h5.5M12 17v5M1.5 9.5v5M22.5 9.5v5M9.5 22h5"/>',
 transfer='<path d="M3 5h6v6H3zM15 13h6v6h-6zM9 8h9v5M15 16H6v-5"/>',
 tbelt='<circle cx="7.5" cy="7" r="4"/><circle cx="16.5" cy="17" r="4"/><path d="M4.8 10 12.8 18.7M11 4.9l9 10M7.5 5.8v2.4M6.3 7h2.4M16.5 15.8v2.4M15.3 17h2.4"/>',
 turbo='<path d="M20.5 4.500H12a8 8 0 1 0 8 8V9h.5z"/><circle cx="12" cy="12.5" r="2"/><path d="M12 10.5c0-2 1-3 2.5-3.2M13.8 13.5c1.7 1 2 2.3 1.5 3.7M10.3 13.5c-1.7 1-3 .6-4-.5"/>',
 hv='<path d="M2.5 7h17v10h-17zM19.5 10h2v4h-2M11.800 8.800 8.500 12.500h5l-3.300 3.700"/>',
 motor='<rect x="4" y="6.5" width="13" height="11" rx="2"/><path d="M17 12h4M7.5 6.5v11M10.5 6.5v11M13.5 6.5v11M6 17.5V20M15 17.5V20M8 6.5V4h5v2.5"/>',
 plus='<path d="M12 4.5v15M4.5 12h15"/>',user='<circle cx="12" cy="8" r="4.2"/><path d="M3.8 21c.8-4.5 4-6.8 8.200-6.800s7.400 2.300 8.200 6.800"/>',
 search='<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',back='<path d="M9 5l7 7-7 7"/>',next='<path d="M15 5l-7 7 7 7"/>',
 eye='<path d="M2 12c2.5-4.7 6-7 10-7s7.5 2.3 10 7c-2.5 4.7-6 7-10 7S4.500 16.700 2 12z"/><circle cx="12" cy="12" r="3"/>',
 burst='<path d="M12 9V2.500M12 21.500V15M9 12H2.500M21.500 12H15M9.500 4.500 12 2l2.500 2.500M9.500 19.500 12 22l2.500-2.500M4.500 9.500 2 12l2.500 2.500M19.500 9.500 22 12l-2.500 2.500"/>',
 sun='<circle cx="12" cy="12" r="4.200"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 edit='<path d="M4 20h4L20 8l-4-4L4 16zM13.500 6.500l4 4"/>',trash='<path d="M4 6.500h16M9 6.500V4h6v2.500M6 6.500 7 21h10l1-14.500M10 10.500v6.500M14 10.500v6.500"/>',
 share='<path d="M20.500 11.700a8.500 8.500 0 0 1-12.600 7.400L3.500 20.500l1.400-4.300a8.500 8.500 0 1 1 15.600-4.500z"/><path d="M9 8.500c-.5 3 2.800 6.800 6.300 6.800l.7-1.900-2-1-.9.900c-1.200-.5-2-1.300-2.500-2.500l.9-.9-1-2z"/>',
 out='<path d="M14 4H5v16h9M10 12h11M17.500 8l4 4-4 4"/>',check='<path d="m4.500 12.500 5 5 10-11"/>',lock='<rect x="4.500" y="10.500" width="15" height="10.500" rx="2"/><path d="M8 10.500V7a4 4 0 0 1 8 0v3.500M12 14.500v2.500"/>',
 coin='<circle cx="12" cy="12" r="9.500"/><path d="M15 8.500c-.8-1-1.800-1.300-3-1.300-1.700 0-3 .8-3 2.300 0 3.300 6.200 1.700 6.200 5 0 1.500-1.500 2.400-3.200 2.400-1.400 0-2.600-.5-3.400-1.600M12 5.500v13"/>')
open('js/icons.js','w',encoding='utf-8',newline='\n').write('// أيقونات خطية موحّدة 24×24 (مولّدة من tools/icons.py)\nexport const ICONS='+json.dumps(I,ensure_ascii=False,indent=0)+';\nexport const ic=(n,c="")=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS.wrench}</svg>`;\n')
print(len(I),'icons')
