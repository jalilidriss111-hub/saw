const D={ // key: [en, ar]
home:['Home','الرئيسية'],garage:['Garage','المرآب'],map:['Race map','الخريطة'],clans:['Clans','الفرق'],profile:['Profile','حسابي'],
n1:['Patience brings safety, haste brings regret.','في التأني السلامة وفي العجلة الندامة'],
n2:['Not recommended for holders of the paper provisional permit (طالو) before the permanent card licence. Racing and acceleration features are for closed, safe tracks only.','لا يُنصح باستعمال التطبيق لحاملي رخصة السياقة المؤقتة الورقية (طالو) قبل الحصول على البطاقة الدائمة. ميزات السباق والتسارع مخصصة للحلبات المغلقة والآمنة فقط.'],
guest:['Continue as guest','الدخول كضيف'],signin:['Sign in (needs cloud setup)','تسجيل الدخول (يتطلب ربط السحابة)'],
news:['Check tyre pressure when the tyres are cold.','افحص ضغط العجلات وهي باردة.'],build:['Featured build: grey coupe, track wing, bronze-free 6-spoke wheels.','تعديل مميز: كوبيه رمادية بجناح خلفي وعجلات سداسية.'],ad:['Ad space','مساحة إعلانية'],
add:['Add car','أضف سيارة'],name:['Name (optional)','الاسم (اختياري)'],make:['Make','الشركة'],model:['Model','الطراز'],year:['Year','السنة'],engine:['Engine','المحرك'],hp:['HP','القوة (حصان)'],trim:['Trim / class','الفئة'],
photos:['Add 4–8 photos, walking around the car in one direction. Keep it centred, same distance.','أضف من 4 إلى 8 صور وأنت تدور حول السيارة في اتجاه واحد، بنفس المسافة والسيارة في الوسط.'],drag:['Drag to rotate','اسحب للتدوير'],
km:['Odometer (km)','عداد الكيلومترات'],oil:['Next oil change (km)','الفيدانج القادم (كلم)'],date:['Reminder date','تاريخ التذكير'],notes:['Build log, filters, brakes, tyres','سجل التعديلات، الفلاتر، الفرامل، العجلات'],save:['Save','حفظ'],saved:['Saved','تم الحفظ'],due:['Maintenance is due','حان وقت الصيانة'],
start:['Start recording','ابدأ التسجيل'],stop:['Stop and save','أوقف واحفظ'],closed:['Confirm you are on a closed, safe track.','أكد أنك في حلبة مغلقة وآمنة.'],nogps:['Location unavailable. Allow it in device settings.','الموقع غير متاح. فعّله من إعدادات الجهاز.'],
radar:['Radar','رادار'],police:['Police','بوليس'],traffic:['Traffic','سيركولاسيو'],hazard:['Hazard','خطر'],confirm:['Confirm','تأكيد'],clear:['Clear','إزالة'],runs:['Your runs','محاولاتك'],
clan:['Clan name or invite ID','اسم الفريق أو رمز الدعوة'],create:['Create','إنشاء'],join:['Join','انضمام'],copy:['Copy ID','نسخ الرمز'],hud:['Camera HUD (passenger or parked)','كاميرا العداد (للراكب أو أثناء التوقف)'],music:['Music','الموسيقى']};
export let lang=localStorage.lang||'en';
export const t=k=>D[k]?.[lang==='ar'?1:0]??k;
export function setLang(l){lang=localStorage.lang=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr'}
