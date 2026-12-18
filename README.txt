A LETTER FOR YOU
================

طريقة التعديل:
1) افتح المجلد.
2) افتح script.js باستخدام Notepad أو VS Code.
3) غيّر النص الموجود بين العلامتين ` في السطر:
   const MESSAGE = `ضع الرسالة هنا`;
4) اترك بقية الملف كما هو.

تشغيل الموقع:
- افتح index.html بالمتصفح مباشرة.
- لرفعه على Netlify: اسحب المجلد (أو محتوياته) إلى Netlify Drop.

الخلفية:
الخلفية الحالية مرسومة بـ CSS كتصميم سماوي مستوحى من أجواء Sky Garden.
إذا أردت وضع صورة Sky Garden الأصلية: ضعها داخل assets باسم sky-garden.jpg،
ثم أضف في بداية body داخل style.css:
body { background: #10172d url("assets/sky-garden.jpg") center/cover fixed no-repeat; }
ويمكنك بعدها إخفاء عناصر .sky إذا رغبت.
