# مبارزة الأبطال — الأسطورة (Heroes Duel — Legend)

لعبة ويب عربية من نوع تقمص الأدوار والمبارزة (RPG) مبنية بالكامل باستخدام HTML وCSS وJavaScript بدون أي اعتماديات خلفية (Backend)، ومصممة بدعم شامل لقارئات الشاشة (TalkBack وVoiceOver وNVDA).

## محتويات اللعبة
- 40 مستوى موزعة على 4 مواسم
- 147 دوراً / مواجهة
- 40 زعيماً
- 11 بطلاً (لكل بطل صورة فريدة مخصصة داخل `HERO_ART` في `game.js`)
- 14 سيفاً
- 4 حيوانات مرافقة (مع خيار اللعب بدون مرافق)
- 16 ملف صوتي وموسيقى (MP3) داخل مجلد `assets/audio/`
- دعم كامل للعمل كتطبيق ويب تقدمي (PWA) عبر `manifest.json` و`sw.js`

## هيكل الملفات
- `index.html`: هيكل صفحة اللعبة
- `styles.css`: جميع التنسيقات والألوان وتصميم الواجهة
- `game.js`: منطق اللعبة البرمجي والصور المدمجة
- `manifest.json`: بيانات تطبيق الويب التقدمي (PWA)
- `sw.js`: ملف Service Worker للتخزين المؤقت والعمل دون إنترنت
- `icon-192.png` و`icon-512.png`: أيقونات التطبيق القياسية (`any`)
- `icon-maskable-192.png` و`icon-maskable-512.png`: أيقونات التطبيق الملائمة للقص (`maskable`) بهوامش أمان قياسية للأندرويد
- `assets/audio/`: جميع ملفات الموسيقى والمؤثرات الصوتية

## طريقة الرفع والتشغيل
1. ارفع جميع الملفات والمجلدات كما هي إلى أي استضافة ويب ثابتة (مثل Netlify أو Vercel أو Cloudflare Pages أو GitHub Pages أو استضافة عادية عبر HTTPS).
2. تأكد من بقاء مجلد `assets/audio/` في نفس المسار بجوار `index.html`.
3. لا يلزم أي إعداد إضافي؛ اللعبة تعمل مباشرة من المتصفح وتدعم التثبيت كتطبيق على الهاتف والعمل دون إنترنت.
4. **للاختبار محلياً على جهازك:** لا تفتح `index.html` بالنقر المزدوج عبر بروتوكول `file://` لأن المتصفحات تحظر `fetch` للصوت و`sw.js`؛ استخدم خادماً محلياً مثل `npx serve` أو إضافة Live Server.

## ملاحظات التخصيص للمشتري
- **استضافة الصوت خارجياً (اختياري):** افتراضياً تعمل ملفات الصوت من نفس الاستضافة محلياً. إذا رغبت في استضافة الصوت على CDN خارجي، يمكنك وضع الرابط الأساسي في المتغير `AUDIO_REMOTE_BASE` داخل `game.js`.
- **التحويل إلى تطبيق أندرويد (TWA / PWABuilder):** بعد رفع اللعبة على نطاقك الخاص، يمكنك فحص الرابط عبر PWABuilder أو Bubblewrap لإنشاء حزمة أندرويد وإضافة ملف `.well-known/assetlinks.json` ببصمة توقيعك (SHA-256) الخاصة.
- **تخصيص الصور:** تتوفر 11 صورة أبطال فريدة في `HERO_ART` و4 صور خصوم أساسية في `ENEMY_ART` داخل `game.js` ويمكن تعديلها أو إضافة صور جديدة بسهولة.
- **الخط:** يستخدم التصميم خط `Cairo` من Google Fonts عند توفر الإنترنت، ويعود للخط الافتراضي للجهاز دون إنترنت.

---

# English Summary

**Heroes Duel — Legend** is a self-contained Arabic RPG web game (HTML/CSS/JS) with comprehensive screen-reader accessibility support (`aria-live`, `aria-label`, `role`, `aria-modal`, `prefers-reduced-motion`) and full PWA support.

## Quick Deployment
1. Upload all files and the `assets/audio/` directory to any static HTTPS host.
2. Open `index.html` over HTTP/HTTPS (do not use `file://`, as browsers block audio `fetch` and `sw.js`). For local testing, run `npx serve` or VS Code Live Server.
3. Optional: Set `AUDIO_REMOTE_BASE` in `game.js` only if hosting audio files on an external CDN.
4. For Android TWA packaging, host a new `.well-known/assetlinks.json` matching your own app package ID and signing key SHA-256 fingerprint.
