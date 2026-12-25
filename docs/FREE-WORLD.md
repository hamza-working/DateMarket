# عالم التمرير المجاني (`/world`)

صفحة جديدة على المسار `/world` تُحاكي فكرة مستودع scroll-world: كلما مرّرتَ، **تتقدم الكاميرا داخل المشهد** ثم تعبر إلى التالي بلا قطع. الفرق أن هذه النسخة **لا تحتاج أي خدمة مدفوعة**: الحركة تُصنع في المتصفح من صور عادية (تكبير نحو نقطة تركيز + انتقال متدرج)، ويمكن إضافة مقطع فيديو لكل مشهد اختيارياً.

> الصور المرفقة الآن هي رسوم الرحلة السابقة، وُضعت لتعمل الصفحة فوراً. **لن تبدو الصفحة فاخرة إلا بصور جيدة**، وهذا ما يشرحه هذا الدليل.

## كيف تعمل

- مجموعة من 5 مشاهد: الواحة، التراث، الحصاد، الجودة، المائدة. ثم أصناف التمور المغربية والعالمية كنص وبطاقات حقيقية.
- من دون جافاسكربت أو مع «تقليل الحركة» تظهر المشاهد كأقسام عادية بنفس المحتوى.
- ملفات الكود: `src/components/world/` والصفحة `src/app/(public)/world/page.tsx`.

## 1) استبدال الصور (الأهم)

كل صورة مشهد في `src/app/(public)/world/page.tsx` داخل المصفوفة `scenes`:

| المشهد | الملف الحالي | مقترح |
|---|---|---|
| الواحة | `/images/journey/oasis.webp` + `oasis-m.webp` للهاتف | منظر نخيل عند الغروب |
| التراث | `/images/journey/heritage.webp` | قصر طيني / واحة بين النخيل |
| الحصاد | `/images/journey/harvest.webp` | عنقود تمر على النخلة |
| الجودة | `/images/journey/quality.webp` | تمر لامع قريب |
| المائدة | `/images/journey/table.webp` | تمر على صينية وشاي |

قواعد الصورة: عرضها 1920 بكسل أو أكثر ونسبتها 16:9، وحجمها بعد التحويل أقل من 400 كيلوبايت. أما `focus` فهو النقطة التي تتقدم الكاميرا نحوها، بنسبتين مئويتين (مثل `"50% 65%"`). ويمكن إضافة `imageMobile` بصورة عمودية 9:16 لتبدو أفضل على الهاتف.

التحويل إلى WebP (على جهازك):

```bash
node -e "require('sharp')('photo.jpg').resize(2400).webp({quality:80}).toFile('public/images/world/oasis.webp')"
```

أو أرسل لي الصور هنا وأجهزها وأربطها لك.

## 2) من أين تحصل على صور جيدة مجاناً؟

**أ) صور هاتفك (أصدقها لمتجر حقيقي).** ضوء النهار قرب نافذة، خلفية بسيطة، لقطة مائلة قليلاً من الأعلى، وضع Portrait إن وُجد.

**ب) مواقع صور مرخّصة:** Unsplash وPexels وPixabay. ابحث بـ `medjool dates`, `dates bowl`, `date palm oasis`, `Moroccan market dates`. **اقرأ الترخيص** وتأكد أنه يسمح بالاستخدام التجاري، ولا تسمِّ صورةً باسم صنف معيّن إلا إن كنتَ متأكداً أنها له.

**ج) مولّدات صور بالذكاء الاصطناعي ذات حصص مجانية:** مثل Google (Gemini/ImageFX) وMicrosoft Designer وLeonardo وIdeogram وAdobe Firefly. **الحصص والشروط تتغير باستمرار**، فتحقق قبل الاعتماد عليها، وراجع شروط الاستخدام التجاري لكل أداة. وافحص كل صورة: التمر المشوَّه والأيدي الغريبة أكثر الأخطاء شيوعاً.

### حزمة التعليمات (Prompts)

الصق **التمهيد** ثم سطر المشهد، بنفس التمهيد لكل المشاهد لتتناسق:

```
Preamble: Photorealistic cinematic photograph, warm golden-hour light, shallow depth of field, natural textures, premium food-brand look, 16:9, no text, no logos, no watermark.
```

- **Oasis:** `Aerial view over a vast palm grove in southern Morocco at golden hour, a mud-brick ksar in the distance, hazy atmosphere.`
- **Heritage:** `A traditional earthen ksar among date palms at dusk, warm light in the windows, calm atmosphere.`
- **Harvest:** `Close view of a large date cluster hanging on a palm, ripe brown dates, soft green blurred background.`
- **Quality:** `Macro shot of glossy ripe dates on a dark wooden table, soft side light, shallow focus.`
- **Table:** `Premium Moroccan dates on a brass tray with a glass of mint tea, traditional wooden table, warm evening light.`

للنسخة العمودية للهاتف أضف `9:16 vertical` بدل `16:9`.

## 3) فيديو اختياري مجاني (لمظهر أقرب للأصل)

المشهد يقبل مقطعاً صامتاً يتحكم به التمرير. حصة مجانية من أدوات تحويل الصورة إلى فيديو (مثل Kling وLuma وHailuo وPika، والحصص تتغير فتحقق منها) تكفي عادةً لبضعة مقاطع قصيرة (5 ثوانٍ).

1. ولّد لكل مشهد مقطعاً من صورته: `slow forward camera push-in toward the center, smooth, no cuts`.
2. حوّل المقطع ليصلح للتمرير (إطارات مفتاحية كثيرة) باستعمال `ffmpeg`:

```bash
ffmpeg -i in.mp4 -an -vf "scale=-2:720" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -g 4 -keyint_min 4 -sc_threshold 0 -movflags +faststart public/videos/oasis.mp4
```

(إعدادات مأخوذة من وثائق مستودع scroll-world نفسه.)

3. أضفه في المشهد داخل `page.tsx`: `video: { src: "/videos/oasis.mp4" }`.

> **تنبيه:** اختبرتُ منطق الحركة بالصور (محاكاة للتمرير)، لكن **لم أختبر تشغيل الفيديو في متصفح حقيقي**، وسلاسة التمرير على فيديو تختلف بين الأجهزة.

## 4) الفرق عن الأصل

الأصل يولّد فيديو بين المشاهد بالذكاء الاصطناعي (مكلف). هنا تُصنع الحركة بالصور، فهي أبسط وأخف، لكنها أقل دراماتيكية. لا يوجد في هذا الكود شيء منسوخ من المستودع، والفكرة (تمرير يتحكم بالزمن مع انتقالات متصلة) هي ما اقتبسته.
