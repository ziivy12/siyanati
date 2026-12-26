// دليل السيارات: الشركة ← الطراز ← سنوات الجيل ← المحركات.
// صيغة السطر: الاسم|بالعربية|الهيكل|من-إلى:محرك,محرك|...
// صيغة المحرك: السعة الأسطوانات [T شاحن] [D ديزل|H هايبرد|P هايبرد قابل للشحن|E كهرباء] [c CVT|a عادي|d مزدوج القابض|m يدوي] [f أمامي|r خلفي|w رباعي|x دفع ثقيل] [لزوجة الزيت] [tb سير توقيت] [p رقم = موعد البواجي بالألف كم]
// البيانات مرجع عام لتسهيل الاختيار، وكتيّب السيارة هو المرجع عند الاختلاف.
const RAW={
'toyota|Toyota|تويوتا|JP':`Camry|كامري|sedan|2007-2011:2.4 I4 a,3.5 V6 a,2.4 I4 H|2012-2017:2.5 I4 a 0W-20,3.5 V6 a 5W-30,2.5 I4 H 0W-20|2018-2024:2.5 I4 a 0W-16,3.5 V6 a 0W-20,2.5 I4 H 0W-16|2025-2026:2.5 I4 H 0W-16
Corolla|كورولا|sedan|2008-2013:1.6 I4 a,1.8 I4 a,2.0 I4 a|2014-2019:1.6 I4 c,1.8 I4 c 0W-20,2.0 I4 c|2020-2026:1.6 I4 c,1.8 I4 H 0W-16,2.0 I4 c 0W-16
Yaris|يارس|sedan|2006-2013:1.3 I4 a,1.5 I4 a|2014-2020:1.3 I4 a,1.5 I4 c|2021-2026:1.5 I4 c
Avalon|أفالون|sedan|2005-2012:3.5 V6 a|2013-2018:3.5 V6 a,2.5 I4 H 0W-20|2019-2022:3.5 V6 a 0W-20,2.5 I4 H 0W-16
Crown|كراون|sedan|2023-2026:2.5 I4 H w 0W-16,2.4 I4 T H w
Land Cruiser|لاند كروزر|suv|2005-2007:4.5 I6 a x,4.7 V8 a x tb|2008-2021:4.0 V6 a x,4.6 V8 a x,5.7 V8 a x 0W-20,4.5 V8 T D a x|2022-2026:3.5 V6 T a x 0W-20,4.0 V6 a x,3.3 V6 T D a x,3.5 V6 T H a x
Prado|برادو|suv|2005-2009:2.7 I4 a x,4.0 V6 a x|2010-2023:2.7 I4 a x,4.0 V6 a x,2.8 I4 T D a x tb|2024-2026:2.4 I4 T a x,2.4 I4 T H a x,2.8 I4 T D a x tb
FJ Cruiser|إف جي كروزر|suv|2007-2023:4.0 V6 a x
Fortuner|فورتشنر|suv|2006-2015:2.7 I4 a x,4.0 V6 a x|2016-2026:2.7 I4 a x,4.0 V6 a x,2.8 I4 T D a x tb
RAV4|راف فور|suv|2006-2012:2.4 I4 a w,2.5 I4 a w|2013-2018:2.0 I4 c,2.5 I4 a w 0W-20,2.5 I4 H w 0W-20|2019-2025:2.0 I4 c 0W-16,2.5 I4 a w 0W-16,2.5 I4 H w 0W-16|2026-2026:2.5 I4 H w 0W-16,2.5 I4 P w 0W-16
Highlander|هايلاندر|suv|2008-2013:2.7 I4 a,3.5 V6 a w|2014-2019:3.5 V6 a w 0W-20,3.5 V6 H w 0W-20|2020-2026:3.5 V6 a w 0W-20,2.4 I4 T a w,2.5 I4 H w 0W-16
Corolla Cross|كورولا كروس|suv|2021-2026:1.8 I4 c,1.8 I4 H,2.0 I4 c 0W-16,2.0 I4 H w 0W-16
C-HR|سي إتش آر|suv|2018-2023:1.2 I4 T c,1.8 I4 H,2.0 I4 c
Rush|راش|suv|2018-2023:1.5 I4 a r
Sequoia|سيكويا|suv|2008-2022:4.6 V8 a x,5.7 V8 a x 0W-20|2023-2026:3.5 V6 T H a x 0W-20
Hilux|هايلكس|pickup|2006-2015:2.0 I4 m r,2.7 I4 a x,4.0 V6 a x,3.0 I4 T D a x tb|2016-2026:2.0 I4 m r,2.7 I4 a x,4.0 V6 a x,2.4 I4 T D a x tb,2.8 I4 T D a x tb
Tundra|تندرا|pickup|2007-2021:4.6 V8 a x,5.7 V8 a x 0W-20|2022-2026:3.5 V6 T a x 0W-20,3.5 V6 T H a x 0W-20
Innova|إنوفا|van|2006-2015:2.0 I4 a r,2.7 I4 a r|2016-2023:2.0 I4 a r,2.7 I4 a r|2024-2026:2.0 I4 H
Sienna|سيينا|van|2011-2020:3.5 V6 a|2021-2026:2.5 I4 H w 0W-16
Hiace|هايس|van|2005-2018:2.7 I4 a r,3.0 I4 T D m r tb|2019-2026:3.5 V6 a r,2.8 I4 T D m r tb
Prius|بريوس|hatch|2010-2015:1.8 I4 H 0W-20|2016-2022:1.8 I4 H 0W-20|2023-2026:2.0 I4 H 0W-16
Supra|سوبرا|coupe|2020-2026:2.0 I4 T a r,3.0 I6 T a r
GR86|جي آر 86|coupe|2022-2026:2.4 H4 a r 0W-20,2.4 H4 m r 0W-20
bZ4X|بي زد فور إكس|suv|2023-2026:E f,E w`,
'lexus|Lexus|لكزس|JP':`ES|إي إس|sedan|2007-2012:3.5 V6 a|2013-2018:2.5 I4 a,3.5 V6 a,2.5 I4 H 0W-20|2019-2025:2.5 I4 a 0W-16,3.5 V6 a 0W-20,2.5 I4 H 0W-16
IS|آي إس|sedan|2006-2013:2.5 V6 a r,3.5 V6 a r|2014-2020:2.0 I4 T a r,3.5 V6 a r,2.5 I4 H r|2021-2026:2.0 I4 T a r,3.5 V6 a r
GS|جي إس|sedan|2006-2011:3.0 V6 a r,3.5 V6 a r,4.6 V8 a r|2012-2020:2.0 I4 T a r,3.5 V6 a r,3.5 V6 H r
LS|إل إس|sedan|2007-2017:4.6 V8 a r,5.0 V8 H w|2018-2026:3.5 V6 T a r 0W-20,3.5 V6 H r
UX|يو إكس|suv|2019-2026:2.0 I4 c 0W-16,2.0 I4 H w 0W-16
NX|إن إكس|suv|2015-2021:2.0 I4 T a w,2.5 I4 H w 0W-20|2022-2026:2.5 I4 a w 0W-16,2.4 I4 T a w,2.5 I4 H w 0W-16,2.5 I4 P w 0W-16
RX|آر إكس|suv|2007-2009:3.5 V6 a w|2010-2015:3.5 V6 a w,3.5 V6 H w|2016-2022:3.5 V6 a w 0W-20,3.5 V6 H w 0W-20,2.0 I4 T a w|2023-2026:2.4 I4 T a w,2.5 I4 H w 0W-16,2.4 I4 T H w
GX|جي إكس|suv|2005-2009:4.7 V8 a x tb|2010-2023:4.6 V8 a x|2024-2026:3.5 V6 T a x 0W-20
LX|إل إكس|suv|2008-2021:5.7 V8 a x 0W-20,4.5 V8 T D a x|2022-2026:3.5 V6 T a x 0W-20,3.5 V6 T H a x 0W-20
RC|آر سي|coupe|2015-2026:2.0 I4 T a r,3.5 V6 a r,5.0 V8 a r
LC|إل سي|coupe|2018-2026:5.0 V8 a r,3.5 V6 H r`,
'nissan|Nissan|نيسان|JP':`Altima|ألتيما|sedan|2007-2012:2.5 I4 c,3.5 V6 c|2013-2018:2.5 I4 c 0W-20,3.5 V6 c 5W-30|2019-2026:2.5 I4 c 0W-20 p169,2.0 I4 T c
Maxima|ماكسيما|sedan|2009-2014:3.5 V6 c 5W-30|2016-2023:3.5 V6 c 0W-20
Sunny|صني|sedan|2006-2011:1.6 I4 a|2012-2020:1.5 I4 a|2021-2026:1.6 I4 c
Sentra|سنترا|sedan|2013-2019:1.6 I4 c,1.8 I4 c|2020-2026:1.6 I4 c,2.0 I4 c 0W-20
Tiida|تيدا|hatch|2006-2013:1.6 I4 a,1.8 I4 a
Kicks|كيكس|suv|2017-2024:1.6 I4 c|2025-2026:2.0 I4 c 0W-20
Juke|جوك|suv|2011-2019:1.6 I4 c,1.6 I4 T c w|2020-2026:1.0 I3 T d
Qashqai|قاشقاي|suv|2007-2013:2.0 I4 c|2014-2021:2.0 I4 c,1.2 I4 T c
X-Trail|إكس تريل|suv|2008-2014:2.5 I4 c w|2015-2022:2.5 I4 c w 0W-20,2.0 I4 c|2023-2026:2.5 I4 c w 0W-20,1.5 I3 T c w
Murano|مورانو|suv|2009-2014:3.5 V6 c w|2015-2024:3.5 V6 c w|2025-2026:2.0 I4 T a w
Pathfinder|باثفايندر|suv|2005-2012:4.0 V6 a x|2013-2021:3.5 V6 c w|2022-2026:3.5 V6 a w 0W-20
X-Terra|إكستيرا|suv|2005-2015:4.0 V6 a x|2021-2026:2.5 I4 a x
Patrol|باترول|suv|2005-2023:4.8 I6 a x|2010-2024:5.6 V8 a x,4.0 V6 a x|2025-2026:3.8 V6 a x,3.5 V6 T a x
Navara|نافارا|pickup|2006-2015:2.5 I4 a x,2.5 I4 T D m x,4.0 V6 a x|2016-2026:2.5 I4 a x,2.3 I4 T D a x
Z|زد|coupe|2009-2020:3.7 V6 a r,3.7 V6 m r|2023-2026:3.0 V6 T a r,3.0 V6 T m r
GT-R|جي تي آر|coupe|2009-2024:3.8 V6 T d w
Urvan|أورفان|van|2007-2012:2.4 I4 m r|2013-2026:2.5 I4 a r`,
'infiniti|Infiniti|إنفينيتي|JP':`Q50|كيو 50|sedan|2014-2015:3.7 V6 a r|2016-2024:2.0 I4 T a r,3.0 V6 T a r,3.0 V6 T a w
Q60|كيو 60|coupe|2017-2022:2.0 I4 T a r,3.0 V6 T a r
Q70|كيو 70|sedan|2011-2019:3.7 V6 a r,5.6 V8 a r
G|جي|sedan|2007-2013:3.5 V6 a r,3.7 V6 a r
QX50|كيو إكس 50|suv|2008-2017:3.7 V6 a w|2019-2025:2.0 I4 T c w
QX55|كيو إكس 55|suv|2022-2025:2.0 I4 T c w
QX60|كيو إكس 60|suv|2013-2020:3.5 V6 c w|2022-2026:3.5 V6 a w 0W-20,2.0 I4 T a w
QX70|كيو إكس 70|suv|2009-2017:3.7 V6 a w,5.0 V8 a w
QX80|كيو إكس 80|suv|2011-2024:5.6 V8 a x|2025-2026:3.5 V6 T a x`,
'honda|Honda|هوندا|JP':`Accord|أكورد|sedan|2008-2012:2.4 I4 a,3.5 V6 a tb|2013-2017:2.4 I4 c 0W-20,3.5 V6 a 0W-20 tb,2.0 I4 H 0W-20|2018-2022:1.5 I4 T c 0W-20,2.0 I4 T a 0W-20,2.0 I4 H 0W-20|2023-2026:1.5 I4 T c 0W-20,2.0 I4 H 0W-20
Civic|سيفيك|sedan|2006-2011:1.8 I4 a,2.0 I4 a|2012-2015:1.8 I4 a 0W-20,2.0 I4 a 0W-20|2016-2021:1.6 I4 c,2.0 I4 c 0W-20,1.5 I4 T c 0W-20|2022-2026:2.0 I4 c 0W-20,1.5 I4 T c 0W-20,2.0 I4 H 0W-20
City|سيتي|sedan|2009-2014:1.5 I4 a|2015-2026:1.5 I4 c 0W-20
HR-V|إتش آر في|suv|2015-2022:1.8 I4 c 0W-20|2023-2026:1.5 I4 c 0W-20,2.0 I4 c w 0W-20
CR-V|سي آر في|suv|2007-2011:2.4 I4 a w|2012-2016:2.4 I4 a w 0W-20|2017-2022:2.4 I4 c w 0W-20,1.5 I4 T c w 0W-20,2.0 I4 H w 0W-20|2023-2026:1.5 I4 T c w 0W-20,2.0 I4 H w 0W-20
Pilot|بايلوت|suv|2009-2015:3.5 V6 a w tb|2016-2022:3.5 V6 a w 0W-20 tb|2023-2026:3.5 V6 a w 0W-20
Odyssey|أوديسي|van|2011-2017:3.5 V6 a 0W-20 tb|2018-2026:3.5 V6 a 0W-20 tb`,
'hyundai|Hyundai|هيونداي|KR':`Accent|أكسنت|sedan|2006-2011:1.4 I4 a,1.6 I4 a|2012-2017:1.4 I4 a,1.6 I4 a|2018-2026:1.4 I4 a,1.6 I4 c,1.5 I4 c
Elantra|إلنترا|sedan|2007-2010:1.6 I4 a,2.0 I4 a|2011-2015:1.6 I4 a,1.8 I4 a|2016-2020:1.6 I4 a,2.0 I4 a|2021-2026:1.6 I4 c,2.0 I4 c 0W-20,1.6 I4 H d
Sonata|سوناتا|sedan|2006-2010:2.4 I4 a,3.3 V6 a|2011-2014:2.0 I4 a,2.4 I4 a|2015-2019:2.0 I4 a,2.4 I4 a|2020-2026:2.0 I4 a,2.5 I4 a 0W-20,1.6 I4 T a,2.0 I4 H a
Azera|أزيرا|sedan|2006-2011:3.3 V6 a,3.8 V6 a|2012-2016:3.0 V6 a,3.3 V6 a|2017-2026:2.5 I4 a,3.0 V6 a,3.5 V6 a
i10|آي 10|hatch|2009-2019:1.1 I4 a,1.2 I4 a|2020-2026:1.2 I4 m,1.2 I4 a
i30|آي 30|hatch|2008-2017:1.6 I4 a,2.0 I4 a|2018-2024:1.6 I4 a,2.0 I4 T d
Venue|فينيو|suv|2020-2026:1.6 I4 c
Kona|كونا|suv|2018-2023:2.0 I4 a,1.6 I4 T d w,E f|2024-2026:2.0 I4 c 0W-20,1.6 I4 T a w,E f
Creta|كريتا|suv|2016-2021:1.6 I4 a,2.0 I4 a|2022-2026:1.5 I4 c,1.5 I4 T d
Tucson|توسان|suv|2005-2009:2.0 I4 a,2.7 V6 a w tb|2010-2015:2.0 I4 a,2.4 I4 a w|2016-2021:2.0 I4 a,1.6 I4 T d w,2.4 I4 a w|2022-2026:2.0 I4 a,2.5 I4 a w 0W-20,1.6 I4 T d w,1.6 I4 T H a w
Santa Fe|سنتافي|suv|2007-2012:2.7 V6 a w tb,2.4 I4 a,3.5 V6 a w|2013-2018:2.4 I4 a,3.3 V6 a w,2.0 I4 T a w|2019-2023:2.5 I4 a,3.5 V6 a w,2.5 I4 T d w|2024-2026:2.5 I4 T d w,3.5 V6 a w,1.6 I4 T H a w
Palisade|باليسيد|suv|2019-2025:3.8 V6 a w|2026-2026:3.5 V6 a w,2.5 I4 T H a w
Staria|ستاريا|van|2022-2026:3.5 V6 a,2.2 I4 T D a
H-1|إتش 1|van|2008-2021:2.4 I4 a r,2.5 I4 T D a r
Ioniq 5|أيونيك 5|suv|2022-2026:E r,E w`,
'kia|Kia|كيا|KR':`Picanto|بيكانتو|hatch|2011-2016:1.0 I3 a,1.2 I4 a|2017-2026:1.0 I3 a,1.2 I4 a
Rio|ريو|sedan|2012-2016:1.4 I4 a,1.6 I4 a|2017-2023:1.4 I4 a,1.6 I4 a
Pegas|بيجاس|sedan|2018-2026:1.4 I4 a
Cerato|سيراتو|sedan|2009-2012:1.6 I4 a,2.0 I4 a|2013-2018:1.6 I4 a,2.0 I4 a|2019-2024:1.6 I4 a,2.0 I4 a
K4|كي 4|sedan|2025-2026:1.6 I4 c,2.0 I4 c 0W-20,1.6 I4 T a
Optima|أوبتيما|sedan|2011-2015:2.0 I4 a,2.4 I4 a|2016-2020:2.0 I4 a,2.4 I4 a,2.0 I4 T a
K5|كي 5|sedan|2021-2026:2.0 I4 a,2.5 I4 a 0W-20,1.6 I4 T a
Cadenza|كادينزا|sedan|2010-2016:3.5 V6 a,3.3 V6 a|2017-2021:3.3 V6 a
K8|كي 8|sedan|2022-2026:2.5 I4 a,3.5 V6 a
Stinger|ستينجر|sedan|2018-2023:2.0 I4 T a r,3.3 V6 T a r
Soul|سول|hatch|2010-2013:1.6 I4 a,2.0 I4 a|2014-2019:1.6 I4 a,2.0 I4 a|2020-2025:1.6 I4 c,2.0 I4 c 0W-20
Seltos|سيلتوس|suv|2020-2026:1.6 I4 a,2.0 I4 c w,1.6 I4 T d w
Sportage|سبورتاج|suv|2005-2010:2.0 I4 a,2.7 V6 a w tb|2011-2015:2.0 I4 a,2.4 I4 a w|2016-2021:2.0 I4 a,2.4 I4 a w,1.6 I4 T d w|2022-2026:2.0 I4 a,2.5 I4 a w 0W-20,1.6 I4 T d w,1.6 I4 T H a w
Sorento|سورينتو|suv|2005-2009:3.3 V6 a x,3.8 V6 a x|2010-2014:2.4 I4 a,3.5 V6 a w|2015-2020:2.4 I4 a,3.3 V6 a w|2021-2026:2.5 I4 a,3.5 V6 a w,2.5 I4 T d w,1.6 I4 T H a w
Telluride|تيلورايد|suv|2020-2026:3.8 V6 a w
Mohave|موهافي|suv|2009-2024:3.8 V6 a x,3.0 V6 T D a x
Carnival|كرنفال|van|2006-2014:3.8 V6 a,2.7 V6 a tb|2015-2020:3.3 V6 a,2.2 I4 T D a|2021-2026:3.5 V6 a,1.6 I4 T H a
EV6|إي في 6|suv|2022-2026:E r,E w`,
'genesis|Genesis|جينيسيس|KR':`G70|جي 70|sedan|2018-2026:2.0 I4 T a r,2.5 I4 T a r,3.3 V6 T a r
G80|جي 80|sedan|2017-2020:3.3 V6 a r,3.8 V6 a r|2021-2026:2.5 I4 T a r,3.5 V6 T a w
G90|جي 90|sedan|2016-2021:3.8 V6 a r,3.3 V6 T a r,5.0 V8 a r|2022-2026:3.5 V6 T a w
GV70|جي في 70|suv|2021-2026:2.5 I4 T a w,3.5 V6 T a w
GV80|جي في 80|suv|2020-2026:2.5 I4 T a w,3.5 V6 T a w`,
'mazda|Mazda|مازدا|JP':`Mazda2|مازدا 2|hatch|2008-2014:1.5 I4 a|2015-2026:1.5 I4 a 0W-20
Mazda3|مازدا 3|sedan|2004-2013:1.6 I4 a,2.0 I4 a|2014-2018:1.6 I4 a,2.0 I4 a 0W-20|2019-2026:1.5 I4 a,2.0 I4 a 0W-20,2.5 I4 a 0W-20
Mazda6|مازدا 6|sedan|2008-2012:2.0 I4 a,2.5 I4 a|2013-2024:2.0 I4 a 0W-20,2.5 I4 a 0W-20,2.5 I4 T a
CX-3|سي إكس 3|suv|2016-2025:2.0 I4 a 0W-20
CX-30|سي إكس 30|suv|2020-2026:2.0 I4 a 0W-20,2.5 I4 a w 0W-20
CX-5|سي إكس 5|suv|2013-2016:2.0 I4 a 0W-20,2.5 I4 a w 0W-20|2017-2026:2.0 I4 a 0W-20,2.5 I4 a w 0W-20,2.5 I4 T a w
CX-9|سي إكس 9|suv|2007-2015:3.7 V6 a w|2016-2023:2.5 I4 T a w
CX-60|سي إكس 60|suv|2023-2026:3.3 I6 T a w,2.5 I4 P a w
CX-90|سي إكس 90|suv|2024-2026:3.3 I6 T a w,2.5 I4 P a w
MX-5|إم إكس 5|coupe|2016-2026:2.0 I4 m r 0W-20,2.0 I4 a r 0W-20`,
'mitsubishi|Mitsubishi|ميتسوبيشي|JP':`Attrage|أتراج|sedan|2014-2026:1.2 I3 c 0W-20
Mirage|ميراج|hatch|2013-2026:1.2 I3 c 0W-20
Lancer|لانسر|sedan|2004-2007:1.3 I4 a tb,1.6 I4 a tb|2008-2017:1.6 I4 a,2.0 I4 c
ASX|إيه إس إكس|suv|2011-2024:1.6 I4 m,2.0 I4 c w
Eclipse Cross|إكليبس كروس|suv|2018-2026:1.5 I4 T c w
Outlander|أوتلاندر|suv|2007-2012:2.4 I4 c w,3.0 V6 a w tb|2013-2021:2.4 I4 c w 0W-20,3.0 V6 a w tb|2022-2026:2.5 I4 c w 0W-20
Montero Sport|مونتيرو سبورت|suv|2009-2015:3.0 V6 a x tb,3.5 V6 a x tb|2016-2026:3.0 V6 a x tb
Pajero|باجيرو|suv|2007-2021:3.0 V6 a x tb,3.5 V6 a x tb,3.8 V6 a x tb
Xpander|إكسباندر|van|2018-2026:1.5 I4 a
L200|إل 200|pickup|2006-2015:2.4 I4 m x,2.5 I4 T D m x tb|2016-2026:2.4 I4 m x,2.4 I4 T D a x`,
'suzuki|Suzuki|سوزوكي|JP':`Swift|سويفت|hatch|2005-2010:1.5 I4 a|2011-2017:1.4 I4 a|2018-2023:1.2 I4 c|2024-2026:1.2 I3 c
Dzire|ديزاير|sedan|2012-2017:1.2 I4 a|2018-2026:1.2 I4 a
Baleno|بالينو|hatch|2016-2021:1.4 I4 a|2022-2026:1.5 I4 a
Ciaz|سياز|sedan|2015-2026:1.5 I4 a
Vitara|فيتارا|suv|2015-2026:1.6 I4 a w,1.4 I4 T a w
Grand Vitara|جراند فيتارا|suv|2006-2015:2.4 I4 a x,3.2 V6 a x|2023-2026:1.5 I4 a w
Jimny|جيمني|suv|2005-2018:1.3 I4 a x|2019-2026:1.5 I4 a x,1.5 I4 m x
Ertiga|إرتيجا|van|2013-2026:1.5 I4 a
Fronx|فرونكس|suv|2023-2026:1.5 I4 a`,
'subaru|Subaru|سوبارو|JP':`Impreza|إمبريزا|sedan|2008-2016:2.0 H4 c w|2017-2026:2.0 H4 c w 0W-20
WRX|دبليو آر إكس|sedan|2015-2021:2.0 H4 T m w,2.5 H4 T m w tb|2022-2026:2.4 H4 T c w
XV|إكس في|suv|2012-2023:2.0 H4 c w 0W-20
Crosstrek|كروستريك|suv|2024-2026:2.0 H4 c w 0W-20,2.5 H4 c w 0W-20
Forester|فورستر|suv|2008-2012:2.5 H4 a w tb|2013-2018:2.0 H4 T c w,2.5 H4 c w 0W-20|2019-2026:2.0 H4 c w 0W-20,2.5 H4 c w 0W-20
Outback|أوتباك|suv|2010-2014:2.5 H4 c w,3.6 H6 a w|2015-2019:2.5 H4 c w 0W-20,3.6 H6 c w|2020-2026:2.5 H4 c w 0W-20,2.4 H4 T c w`,
'isuzu|Isuzu|إيسوزو|JP':`D-Max|دي ماكس|pickup|2005-2011:2.4 I4 m r,3.0 I4 T D m x|2012-2019:2.5 I4 T D m x,3.0 I4 T D a x|2020-2026:1.9 I4 T D a x,3.0 I4 T D a x
MU-X|إم يو إكس|suv|2014-2020:3.0 I4 T D a x|2021-2026:1.9 I4 T D a x,3.0 I4 T D a x`,
'ford|Ford|فورد|US':`Fusion|فيوجن|sedan|2010-2012:2.5 I4 a,3.0 V6 a|2013-2020:2.5 I4 a,1.5 I4 T a,2.0 I4 T a,2.0 I4 H
Taurus|توروس|sedan|2010-2019:3.5 V6 a,3.5 V6 T a w|2020-2026:1.5 I4 T a,2.0 I4 T a
Mustang|موستنج|coupe|2005-2010:4.0 V6 a r,4.6 V8 a r|2011-2014:3.7 V6 a r,5.0 V8 a r|2015-2023:2.3 I4 T a r,3.7 V6 a r,5.0 V8 a r|2024-2026:2.3 I4 T a r,5.0 V8 a r
EcoSport|إيكو سبورت|suv|2014-2022:1.5 I4 a,1.0 I3 T a
Escape|إسكيب|suv|2008-2012:2.5 I4 a,3.0 V6 a w|2013-2019:2.5 I4 a,1.5 I4 T a,2.0 I4 T a w|2020-2026:1.5 I3 T a,2.0 I4 T a w,2.5 I4 H
Edge|إيدج|suv|2007-2014:3.5 V6 a w,2.0 I4 T a|2015-2024:3.5 V6 a w,2.0 I4 T a w,2.7 V6 T a w
Explorer|إكسبلورر|suv|2006-2010:4.0 V6 a x,4.6 V8 a x|2011-2019:3.5 V6 a w,2.3 I4 T a w,3.5 V6 T a w|2020-2026:2.3 I4 T a w,3.0 V6 T a w
Expedition|إكسبيديشن|suv|2007-2014:5.4 V8 a x|2015-2026:3.5 V6 T a x
Bronco|برونكو|suv|2021-2026:2.3 I4 T a x,2.7 V6 T a x
Everest|إيفرست|suv|2015-2022:2.5 I4 a x,3.2 I5 T D a x|2023-2026:2.3 I4 T a x,2.0 I4 T D a x
Territory|تيريتوري|suv|2021-2026:1.5 I4 T c,1.8 I4 T d
F-150|إف 150|pickup|2009-2014:5.0 V8 a x,3.5 V6 T a x,3.7 V6 a x|2015-2020:5.0 V8 a x,3.5 V6 T a x,2.7 V6 T a x,3.3 V6 a x|2021-2026:5.0 V8 a x,3.5 V6 T a x,2.7 V6 T a x,3.5 V6 T H a x
Ranger|رينجر|pickup|2012-2022:2.5 I4 m x,2.2 I4 T D m x,3.2 I5 T D a x|2023-2026:2.3 I4 T a x,2.0 I4 T D a x,3.0 V6 T D a x`,
'lincoln|Lincoln|لينكون|US':`MKZ|إم كيه زد|sedan|2013-2020:2.0 I4 T a,3.7 V6 a,3.0 V6 T a w
Navigator|نافيجيتور|suv|2007-2014:5.4 V8 a x|2015-2026:3.5 V6 T a x
Aviator|أفياتور|suv|2020-2026:3.0 V6 T a w
Nautilus|نوتيلوس|suv|2019-2026:2.0 I4 T a w,2.7 V6 T a w`,
'chevrolet|Chevrolet|شفروليه|US':`Aveo|أفيو|sedan|2006-2018:1.6 I4 a tb
Cruze|كروز|sedan|2009-2017:1.6 I4 a tb,1.8 I4 a tb,1.4 I4 T a
Malibu|ماليبو|sedan|2008-2012:2.4 I4 a|2013-2015:2.4 I4 a,2.5 I4 a|2016-2025:1.5 I4 T a,2.0 I4 T a
Impala|إمبالا|sedan|2006-2013:3.5 V6 a,3.6 V6 a|2014-2020:3.6 V6 a,2.5 I4 a
Camaro|كمارو|coupe|2010-2015:3.6 V6 a r,6.2 V8 a r|2016-2024:2.0 I4 T a r,3.6 V6 a r,6.2 V8 a r
Corvette|كورفيت|coupe|2005-2013:6.0 V8 a r,6.2 V8 a r|2014-2019:6.2 V8 a r|2020-2026:6.2 V8 d r
Groove|جروف|suv|2022-2026:1.5 I4 c
Captiva|كابتيفا|suv|2007-2017:2.4 I4 a,3.0 V6 a w|2021-2026:1.5 I4 T c
Equinox|إكوينوكس|suv|2010-2017:2.4 I4 a,3.6 V6 a w|2018-2024:1.5 I4 T a w,2.0 I4 T a w|2025-2026:1.5 I4 T c w
Traverse|ترافيرس|suv|2009-2023:3.6 V6 a w|2024-2026:2.5 I4 T a w
Blazer|بليزر|suv|2019-2025:3.6 V6 a w,2.0 I4 T a w
Tahoe|تاهو|suv|2007-2014:5.3 V8 a x,6.0 V8 a x|2015-2020:5.3 V8 a x 0W-20,6.2 V8 a x 0W-20|2021-2026:5.3 V8 a x 0W-20,6.2 V8 a x,3.0 I6 T D a x
Suburban|سوبربان|suv|2007-2014:5.3 V8 a x,6.0 V8 a x|2015-2020:5.3 V8 a x 0W-20,6.2 V8 a x 0W-20|2021-2026:5.3 V8 a x 0W-20,6.2 V8 a x
Silverado|سيلفرادو|pickup|2007-2013:4.8 V8 a x,5.3 V8 a x,6.2 V8 a x|2014-2018:4.3 V6 a x 0W-20,5.3 V8 a x 0W-20,6.2 V8 a x 0W-20|2019-2026:2.7 I4 T a x,5.3 V8 a x 0W-20,6.2 V8 a x`,
'gmc|GMC|جي إم سي|US':`Terrain|تيرين|suv|2010-2017:2.4 I4 a,3.6 V6 a w|2018-2024:1.5 I4 T a w,2.0 I4 T a w|2025-2026:1.5 I4 T c w
Acadia|أكاديا|suv|2007-2016:3.6 V6 a w|2017-2023:3.6 V6 a w,2.0 I4 T a w|2024-2026:2.5 I4 T a w
Yukon|يوكن|suv|2007-2014:5.3 V8 a x,6.2 V8 a x|2015-2020:5.3 V8 a x 0W-20,6.2 V8 a x 0W-20|2021-2026:5.3 V8 a x 0W-20,6.2 V8 a x,3.0 I6 T D a x
Sierra|سييرا|pickup|2007-2013:5.3 V8 a x,6.2 V8 a x|2014-2018:4.3 V6 a x 0W-20,5.3 V8 a x 0W-20,6.2 V8 a x 0W-20|2019-2026:2.7 I4 T a x,5.3 V8 a x 0W-20,6.2 V8 a x`,
'cadillac|Cadillac|كاديلاك|US':`CTS|سي تي إس|sedan|2008-2013:3.6 V6 a r|2014-2019:2.0 I4 T a r,3.6 V6 a r
CT4|سي تي 4|sedan|2020-2026:2.0 I4 T a r,2.7 I4 T a r
CT5|سي تي 5|sedan|2020-2026:2.0 I4 T a r,3.0 V6 T a r
XT4|إكس تي 4|suv|2019-2025:2.0 I4 T a w
XT5|إكس تي 5|suv|2017-2025:3.6 V6 a w,2.0 I4 T a w
XT6|إكس تي 6|suv|2020-2025:3.6 V6 a w,2.0 I4 T a w
SRX|إس آر إكس|suv|2010-2016:3.0 V6 a w,3.6 V6 a w
Escalade|إسكاليد|suv|2007-2014:6.2 V8 a x|2015-2020:6.2 V8 a x 0W-20|2021-2026:6.2 V8 a x`,
'dodge|Dodge|دودج|US':`Charger|تشارجر|sedan|2006-2010:2.7 V6 a r,3.5 V6 a r tb,5.7 V8 a r|2011-2023:3.6 V6 a r,5.7 V8 a r,6.4 V8 a r 0W-40
Challenger|تشالنجر|coupe|2009-2010:3.5 V6 a r tb,5.7 V8 a r|2011-2023:3.6 V6 a r,5.7 V8 a r,6.4 V8 a r 0W-40
Durango|دورانجو|suv|2011-2026:3.6 V6 a w,5.7 V8 a w
Neon|نيون|sedan|2017-2021:1.6 I4 a`,
'ram|Ram|رام|US':`1500|1500|pickup|2009-2018:3.6 V6 a x,5.7 V8 a x|2019-2024:3.6 V6 a x 0W-20,5.7 V8 a x 0W-20|2025-2026:3.6 V6 a x 0W-20,3.0 I6 T a x`,
'jeep|Jeep|جيب|US':`Renegade|رينيجيد|suv|2015-2023:1.4 I4 T a tb,2.4 I4 a w 0W-20
Compass|كومباس|suv|2007-2016:2.4 I4 c w|2017-2026:2.4 I4 a w 0W-20,1.3 I4 T a w,2.0 I4 T a w
Cherokee|شيروكي|suv|2014-2023:2.4 I4 a w 0W-20,3.2 V6 a w,2.0 I4 T a w
Grand Cherokee|جراند شيروكي|suv|2005-2010:3.7 V6 a x,4.7 V8 a x,5.7 V8 a x|2011-2021:3.6 V6 a x,5.7 V8 a x,6.4 V8 a x 0W-40|2022-2026:3.6 V6 a x 0W-20,5.7 V8 a x,2.0 I4 T P a x
Wrangler|رانجلر|suv|2007-2011:3.8 V6 a x|2012-2018:3.6 V6 a x|2019-2026:3.6 V6 a x 0W-20,2.0 I4 T a x,2.0 I4 T P a x
Gladiator|جلاديتور|pickup|2020-2026:3.6 V6 a x 0W-20`,
'chrysler|Chrysler|كرايسلر|US':`300|300|sedan|2005-2010:2.7 V6 a r,3.5 V6 a r tb,5.7 V8 a r|2011-2023:3.6 V6 a r,5.7 V8 a r
Pacifica|باسيفيكا|van|2017-2026:3.6 V6 a 0W-20,3.6 V6 P 0W-20`,
'tesla|Tesla|تسلا|US':`Model 3|موديل 3|sedan|2018-2026:E r,E w
Model Y|موديل واي|suv|2020-2026:E r,E w
Model S|موديل إس|sedan|2013-2026:E r,E w
Model X|موديل إكس|suv|2016-2026:E w`,
'bmw|BMW|بي إم دبليو|DE':`3 Series|الفئة الثالثة|sedan|2005-2011:2.0 I4 a r,2.5 I6 a r,3.0 I6 T a r|2012-2018:1.5 I3 T a r,2.0 I4 T a r,3.0 I6 T a r|2019-2026:2.0 I4 T a r,3.0 I6 T a w,2.0 I4 T P a r
4 Series|الفئة الرابعة|coupe|2014-2020:2.0 I4 T a r,3.0 I6 T a r|2021-2026:2.0 I4 T a r,3.0 I6 T a w
5 Series|الفئة الخامسة|sedan|2004-2009:2.5 I6 a r,3.0 I6 a r|2010-2016:2.0 I4 T a r,3.0 I6 T a r|2017-2023:2.0 I4 T a r,3.0 I6 T a r,2.0 I4 T P a r|2024-2026:2.0 I4 T a r,3.0 I6 T a w,E r
7 Series|الفئة السابعة|sedan|2009-2015:3.0 I6 T a r,4.4 V8 T a r|2016-2022:2.0 I4 T a r,3.0 I6 T a r,4.4 V8 T a w|2023-2026:3.0 I6 T a r,4.4 V8 T a w,E w
X1|إكس 1|suv|2010-2015:2.0 I4 T a w|2016-2022:2.0 I4 T a w,1.5 I3 T d|2023-2026:1.5 I3 T d,2.0 I4 T d w
X3|إكس 3|suv|2011-2017:2.0 I4 T a w,3.0 I6 T a w|2018-2026:2.0 I4 T a w,3.0 I6 T a w
X4|إكس 4|suv|2015-2025:2.0 I4 T a w,3.0 I6 T a w
X5|إكس 5|suv|2007-2013:3.0 I6 T a w,4.8 V8 a w,4.4 V8 T a w|2014-2018:3.0 I6 T a w,4.4 V8 T a w,2.0 I4 T P a w|2019-2026:3.0 I6 T a w,4.4 V8 T a w,3.0 I6 T P a w
X6|إكس 6|suv|2008-2026:3.0 I6 T a w,4.4 V8 T a w
X7|إكس 7|suv|2019-2026:3.0 I6 T a w,4.4 V8 T a w`,
'mercedes|Mercedes-Benz|مرسيدس|DE':`A-Class|الفئة A|hatch|2013-2018:1.6 I4 T d,2.0 I4 T d|2019-2026:1.3 I4 T d,2.0 I4 T d
C-Class|الفئة C|sedan|2008-2014:1.8 I4 T a r,3.5 V6 a r|2015-2021:1.6 I4 T a r,2.0 I4 T a r,3.0 V6 T a w|2022-2026:1.5 I4 T a r,2.0 I4 T a r
E-Class|الفئة E|sedan|2010-2016:1.8 I4 T a r,2.0 I4 T a r,3.5 V6 a r,4.7 V8 T a r|2017-2023:2.0 I4 T a r,3.0 V6 T a w,3.0 I6 T a w|2024-2026:2.0 I4 T a r,3.0 I6 T a w
S-Class|الفئة S|sedan|2006-2013:3.5 V6 a r,5.5 V8 a r,4.7 V8 T a r|2014-2020:3.0 V6 T a r,4.7 V8 T a r,4.0 V8 T a w|2021-2026:3.0 I6 T a w,4.0 V8 T a w
CLA|سي إل إيه|sedan|2014-2019:1.6 I4 T d,2.0 I4 T d|2020-2025:1.3 I4 T d,2.0 I4 T d
GLA|جي إل إيه|suv|2015-2019:1.6 I4 T d,2.0 I4 T d w|2020-2026:1.3 I4 T d,2.0 I4 T d w
GLC|جي إل سي|suv|2016-2022:2.0 I4 T a w,3.0 V6 T a w|2023-2026:2.0 I4 T a w
GLE|جي إل إي|suv|2016-2019:3.0 V6 T a w,2.0 I4 T a w|2020-2026:2.0 I4 T a w,3.0 I6 T a w,4.0 V8 T a w
GLS|جي إل إس|suv|2016-2019:3.0 V6 T a w,4.7 V8 T a w|2020-2026:3.0 I6 T a w,4.0 V8 T a w
G-Class|الفئة G|suv|2009-2018:5.5 V8 a x,4.0 V8 T a x,5.5 V8 T a x|2019-2026:4.0 V8 T a x,3.0 I6 T a x`,
'audi|Audi|أودي|DE':`A3|إيه 3|sedan|2014-2020:1.4 I4 T d tb,1.8 I4 T d,2.0 I4 T d w|2021-2026:1.4 I4 T a tb,2.0 I4 T d w
A4|إيه 4|sedan|2008-2015:1.8 I4 T c,2.0 I4 T c|2016-2025:1.4 I4 T d tb,2.0 I4 T d w
A5|إيه 5|coupe|2008-2016:2.0 I4 T c,3.0 V6 a w|2017-2024:2.0 I4 T d w
A6|إيه 6|sedan|2005-2011:2.8 V6 c,3.0 V6 a w|2012-2018:2.0 I4 T d,3.0 V6 a w|2019-2026:2.0 I4 T d w,3.0 V6 T d w
A8|إيه 8|sedan|2010-2017:3.0 V6 a w,4.0 V8 T a w|2018-2026:3.0 V6 T a w,4.0 V8 T a w
Q3|كيو 3|suv|2012-2018:1.4 I4 T d tb,2.0 I4 T a w|2019-2026:1.4 I4 T d tb,2.0 I4 T a w
Q5|كيو 5|suv|2009-2017:2.0 I4 T a w,3.0 V6 a w|2018-2026:2.0 I4 T d w
Q7|كيو 7|suv|2006-2015:3.6 V6 a w,3.0 V6 a w,4.2 V8 a w|2016-2026:2.0 I4 T a w,3.0 V6 T a w
Q8|كيو 8|suv|2019-2026:3.0 V6 T a w`,
'volkswagen|Volkswagen|فولكس واجن|DE':`Golf|جولف|hatch|2009-2013:1.4 I4 T d,2.0 I4 T d|2014-2020:1.4 I4 T d tb,2.0 I4 T d|2021-2026:1.4 I4 T a tb,2.0 I4 T d
Jetta|جيتا|sedan|2006-2010:2.0 I4 a tb,2.5 I5 a|2011-2018:2.0 I4 a,2.5 I5 a,1.4 I4 T d|2019-2026:1.4 I4 T a tb,1.5 I4 T a tb
Passat|باسات|sedan|2006-2011:2.0 I4 T d,3.6 V6 d w|2012-2015:2.5 I5 a,3.6 V6 d|2016-2022:1.4 I4 T d tb,1.8 I4 T d,2.0 I4 T d
T-Roc|تي روك|suv|2019-2026:1.4 I4 T a tb,2.0 I4 T d w
Tiguan|تيجوان|suv|2009-2016:2.0 I4 T a w,1.4 I4 T d|2017-2026:1.4 I4 T d tb,2.0 I4 T d w
Teramont|تيرامونت|suv|2018-2026:2.0 I4 T a w,3.6 V6 a w
Touareg|طوارق|suv|2003-2010:3.6 V6 a w,4.2 V8 a w|2011-2018:3.6 V6 a w|2019-2026:3.0 V6 T a w`,
'porsche|Porsche|بورشه|DE':`911|911|coupe|2005-2011:3.6 H6 a r,3.8 H6 a r|2012-2019:3.4 H6 d r,3.0 H6 T d r|2020-2026:3.0 H6 T d r
Cayenne|كايين|suv|2003-2010:3.6 V6 a w,4.8 V8 a w|2011-2017:3.6 V6 a w,4.8 V8 a w|2018-2026:3.0 V6 T a w,2.9 V6 T a w,4.0 V8 T a w
Macan|ماكان|suv|2014-2024:2.0 I4 T d w,3.0 V6 T d w|2024-2026:E w
Panamera|باناميرا|sedan|2010-2016:3.6 V6 d r,4.8 V8 d r|2017-2026:3.0 V6 T d r,2.9 V6 T d w
Taycan|تايكان|sedan|2020-2026:E r,E w`,
'landrover|Land Rover|لاند روفر|UK':`Defender|ديفندر|suv|2020-2026:2.0 I4 T a x,3.0 I6 T a x,5.0 V8 a x
Discovery|ديسكفري|suv|2010-2016:5.0 V8 a x,3.0 V6 a x|2017-2026:3.0 V6 a x,2.0 I4 T a x,3.0 I6 T a x
Range Rover|رينج روفر|suv|2010-2012:5.0 V8 a x|2013-2021:3.0 V6 a x,5.0 V8 a x,3.0 I6 T a x|2022-2026:3.0 I6 T a x,4.4 V8 T a x
Range Rover Sport|رينج روفر سبورت|suv|2010-2013:5.0 V8 a x|2014-2022:3.0 V6 a x,5.0 V8 a x,3.0 I6 T a x|2023-2026:3.0 I6 T a x,4.4 V8 T a x
Evoque|إيفوك|suv|2012-2018:2.0 I4 T a w|2019-2026:2.0 I4 T a w
Velar|فيلار|suv|2018-2026:2.0 I4 T a w,3.0 V6 a w,3.0 I6 T a w`,
'mini|MINI|ميني|UK':`Cooper|كوبر|hatch|2007-2013:1.6 I4 a,1.6 I4 T a|2014-2024:1.5 I3 T a,2.0 I4 T a|2025-2026:1.5 I3 T d,2.0 I4 T d,E f
Countryman|كانتري مان|suv|2011-2016:1.6 I4 a,1.6 I4 T a w|2017-2023:1.5 I3 T a,2.0 I4 T a w|2024-2026:1.5 I3 T d,2.0 I4 T d w,E w`,
'volvo|Volvo|فولفو|SE':`S60|إس 60|sedan|2011-2018:1.6 I4 T d,2.0 I4 T a tb,2.5 I5 T a tb|2019-2026:2.0 I4 T a tb,2.0 I4 T P a w tb
XC40|إكس سي 40|suv|2018-2026:1.5 I3 T d tb,2.0 I4 T a w tb,E w
XC60|إكس سي 60|suv|2009-2017:2.0 I4 T a tb,3.0 I6 T a w|2018-2026:2.0 I4 T a w tb,2.0 I4 T P a w tb
XC90|إكس سي 90|suv|2003-2014:2.5 I5 T a w tb,3.2 I6 a w|2015-2026:2.0 I4 T a w tb,2.0 I4 T P a w tb`,
'peugeot|Peugeot|بيجو|FR':`208|208|hatch|2013-2019:1.2 I3 a tb,1.6 I4 a|2020-2026:1.2 I3 T a tb
301|301|sedan|2013-2022:1.6 I4 a tb
3008|3008|suv|2010-2016:1.6 I4 T a|2017-2026:1.6 I4 T a
5008|5008|suv|2018-2026:1.6 I4 T a`,
'renault|Renault|رينو|FR':`Symbol|سيمبول|sedan|2009-2022:1.6 I4 a tb
Duster|داستر|suv|2012-2017:1.6 I4 m tb,2.0 I4 a w tb|2018-2026:1.6 I4 c,2.0 I4 a w tb,1.3 I4 T c
Koleos|كوليوس|suv|2009-2016:2.5 I4 c w|2017-2025:2.5 I4 c w
Megane|ميجان|sedan|2010-2016:1.6 I4 a tb,2.0 I4 c|2017-2023:1.6 I4 c`,
'mg|MG|إم جي|CN':`MG5|إم جي 5|sedan|2020-2026:1.5 I4 c,1.5 I4 T d
MG6|إم جي 6|sedan|2018-2024:1.5 I4 T d
GT|جي تي|sedan|2022-2026:1.5 I4 c,1.5 I4 T d
ZS|زد إس|suv|2018-2026:1.5 I4 a,1.3 I3 T a,E f
HS|إتش إس|suv|2019-2026:1.5 I4 T d,2.0 I4 T d w
RX5|آر إكس 5|suv|2018-2026:1.5 I4 T d,2.0 I4 T d w
RX8|آر إكس 8|suv|2019-2026:2.0 I4 T a x
T60|تي 60|pickup|2019-2026:2.0 I4 T D a x,2.8 I4 T D m x`,
'geely|Geely|جيلي|CN':`Emgrand|إمجراند|sedan|2014-2021:1.5 I4 m,1.5 I4 c|2022-2026:1.5 I4 c
Coolray|كولراي|suv|2020-2026:1.5 I3 T d
Azkarra|أزكارا|suv|2020-2026:1.5 I3 T d,1.5 I3 T H d w
Tugella|توجيلا|suv|2021-2026:2.0 I4 T a w
Monjaro|مونجارو|suv|2022-2026:2.0 I4 T a w
Okavango|أوكافانجو|suv|2021-2026:1.5 I3 T H d`,
'chery|Chery|شيري|CN':`Arrizo 5|أريزو 5|sedan|2016-2026:1.5 I4 c
Arrizo 6|أريزو 6|sedan|2019-2026:1.5 I4 T c
Tiggo 2|تيجو 2|suv|2018-2026:1.5 I4 a,1.5 I4 c
Tiggo 4|تيجو 4|suv|2019-2026:1.5 I4 c,1.5 I4 T c
Tiggo 7|تيجو 7|suv|2018-2026:1.5 I4 T c,1.6 I4 T d
Tiggo 8|تيجو 8|suv|2020-2026:1.6 I4 T d,2.0 I4 T d w`,
'haval|Haval|هافال|CN':`Jolion|جوليون|suv|2021-2026:1.5 I4 T d,1.5 I4 H
H6|إتش 6|suv|2014-2020:1.5 I4 T d,2.0 I4 T d|2021-2026:1.5 I4 T d,2.0 I4 T d w,1.5 I4 T H
H9|إتش 9|suv|2016-2026:2.0 I4 T a x
Dargo|دارجو|suv|2022-2026:2.0 I4 T d w`,
'gwm|GWM|جريت وول|CN':`Tank 300|تانك 300|suv|2022-2026:2.0 I4 T a x
Tank 500|تانك 500|suv|2023-2026:3.0 V6 T a x,2.0 I4 T H a x
Poer|باور|pickup|2020-2026:2.0 I4 T a x,2.0 I4 T D a x`,
'changan|Changan|شانجان|CN':`Alsvin|ألسفن|sedan|2019-2026:1.5 I4 d,1.5 I4 a
Eado Plus|إيدو بلس|sedan|2020-2026:1.6 I4 d,1.4 I4 T d
UNI-V|يوني في|sedan|2022-2026:1.5 I4 T d,2.0 I4 T a
CS35 Plus|سي إس 35 بلس|suv|2019-2026:1.4 I4 T d,1.6 I4 a
CS75 Plus|سي إس 75 بلس|suv|2020-2026:1.5 I4 T a,2.0 I4 T a
CS85|سي إس 85|suv|2020-2025:2.0 I4 T a
CS95|سي إس 95|suv|2018-2026:2.0 I4 T a w
UNI-T|يوني تي|suv|2021-2026:1.5 I4 T d
UNI-K|يوني كيه|suv|2021-2026:2.0 I4 T a w`,
'jetour|Jetour|جيتور|CN':`X70|إكس 70|suv|2020-2026:1.5 I4 T d,1.6 I4 T d
X90|إكس 90|suv|2021-2026:1.6 I4 T d,2.0 I4 T d
Dashing|داشنج|suv|2022-2026:1.5 I4 T d,1.6 I4 T d
T2|تي 2|suv|2023-2026:2.0 I4 T d w`,
'gac|GAC|جي إيه سي|CN':`GA4|جي إيه 4|sedan|2018-2024:1.5 I4 a,1.3 I4 T a
Empow|إمباو|sedan|2022-2026:1.5 I4 T d
GS3|جي إس 3|suv|2018-2026:1.5 I4 a,1.5 I4 T d
GS4|جي إس 4|suv|2016-2026:1.5 I4 T d
GS8|جي إس 8|suv|2017-2026:2.0 I4 T a w
Emkoo|إمكو|suv|2023-2026:1.5 I4 T d,2.0 I4 H`,
'byd|BYD|بي واي دي|CN':`Atto 3|أتو 3|suv|2022-2026:E f
Dolphin|دولفين|hatch|2023-2026:E f
Seal|سيل|sedan|2023-2026:E r,E w
Han|هان|sedan|2021-2026:E f,E w
Song Plus|سونج بلس|suv|2021-2026:1.5 I4 P,E f
Qin Plus|تشين بلس|sedan|2021-2026:1.5 I4 P,E f`};
const F={T:'turbo',D:'diesel',H:'hybrid',P:'phev',E:'ev'},TR={c:'cvt',a:'auto',d:'dct',m:'manual'},DR={f:'fwd',r:'rwd',w:'awd',x:'4x4'};
export function engine(s){const e={raw:s,fuel:'petrol',turbo:false,trans:'',drive:'fwd',oil:'',tbelt:false,plugKm:0,disp:0,cyl:''};
  for(const t of s.trim().split(/\s+/)){if(/^\d\.\d$/.test(t))e.disp=+t;else if(/^([IVHW]\d+)$/.test(t))e.cyl=t;else if(t==='T')e.turbo=true;else if(/^[DHPE]$/.test(t))e.fuel=F[t];else if(TR[t])e.trans=TR[t];else if(DR[t])e.drive=DR[t];else if(/^\d+W-\d+$/.test(t))e.oil=t;else if(t==='tb')e.tbelt=true;else if(/^p\d+$/.test(t))e.plugKm=+t.slice(1)*1000}
  if(!e.trans)e.trans=e.fuel==='ev'?'ev':e.fuel==='hybrid'||e.fuel==='phev'?'ecvt':'auto';return e}
export const TRN={cvt:'CVT',auto:'قير عادي',dct:'قير مزدوج القابض',manual:'قير يدوي',ecvt:'قير هايبرد',ev:'كهربائية'},DRN={fwd:'دفع أمامي',rwd:'دفع خلفي',awd:'دفع رباعي',['4x4']:'دبل'};
export const FUEL={petrol:'بنزين',diesel:'ديزل',hybrid:'هايبرد',phev:'هايبرد قابل للشحن',ev:'كهرباء'},BODY={sedan:'سيدان',suv:'دفع رباعي',pickup:'بيك أب',hatch:'هاتشباك',coupe:'كوبيه',van:'عائلية'};
export function engineName(e){if(e.fuel==='ev')return'كهربائي';const t=[];if(e.disp)t.push(e.disp.toFixed(1));if(e.cyl)t.push(e.cyl);return t.join(' ')+(e.turbo&&e.fuel!=='diesel'?' تيربو':'')+(e.fuel==='petrol'?'':' '+FUEL[e.fuel])}
export const MAKES=Object.entries(RAW).map(([h,b])=>{const[id,en,ar,c]=h.split('|');return{id,en,ar,c,models:b.split('\n').map(l=>{const[n,a,body,...g]=l.split('|');return{id:n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),en:n,ar:a,body,gens:g.map(x=>{const i=x.indexOf(':'),[f,t]=x.slice(0,i).split('-').map(Number);return{from:f,to:t,engines:x.slice(i+1).split(',')}})}})}});
export const REGION={JP:'يابانية',KR:'كورية',US:'أمريكية',DE:'ألمانية',UK:'بريطانية',CN:'صينية',SE:'سويدية',FR:'فرنسية'};
// المجسّمات الأصلية المتوفرة. لا يُعرض هيكل لأي سيارة ليست هنا.
const BODIES3D=[{make:'nissan',model:'altima',from:2019,to:2022,model3d:'nissan-altima-2019',shape:'altima'}];
export const body3d=c=>BODIES3D.find(b=>b.make===c.make&&b.model===c.model&&c.year>=b.from&&c.year<=b.to)||null;
