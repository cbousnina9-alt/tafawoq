---
title: "ملخص درس الدالة اللوغاريتمية النيبيرية ln للبكالوريا: الخواص والمعادلات والنهايات مع أمثلة محلولة"
description: "ملخص شامل لدرس الدالة اللوغاريتمية النيبيرية في السنة الثالثة ثانوي: مجموعة التعريف، الخواص الجبرية، حل المعادلات والمتراجحات، المشتقة، النهايات الشهيرة، المتباينة ln x ≤ x − 1، ومسائل العتبة في المتتاليات، مع أخطاء شائعة تُفقد النقاط."
category: advice
lang: ar
date: 2026-12-22
---

تأتي الدالة اللوغاريتمية النيبيرية مباشرة بعد الدالة الأسية في برنامج السنة الثالثة ثانوي للشعب العلمية، وهي «وجهها الآخر»: كل ما تفعله الأسية تستطيع <span dir="ltr">ln</span> أن تعكسه. وتظهر في البكالوريا في ثلاثة مواضع على الأقل: تمرين دراسة دالة كاملة، وسؤال «عيّن أصغر عدد طبيعي <span dir="ltr">n</span>» في تمرين المتتاليات، وحل معادلات أسية مثل <span dir="ltr">eˣ = 5</span>. هذا الملخص يرتّب الدرس في خطوات، ويرفق كل قاعدة بمثال محلول، ثم يجمع الأخطاء التي تتكرر في أوراق التلاميذ.

## 1. التعريف وأول النتائج

الدالة اللوغاريتمية النيبيرية هي الدالة العكسية للدالة الأسية: من أجل كل عدد حقيقي <span dir="ltr">x &gt; 0</span> و <span dir="ltr">y</span> حقيقي:

<span dir="ltr">y = ln x ⟺ x = eʸ</span>

ومن هذا التعريف وحده نستنتج ما يجب أن يكون حاضرًا دائمًا:

- <span dir="ltr">ln</span> معرّفة على <span dir="ltr">]0 ; +∞[</span> فقط: لا معنى لـ <span dir="ltr">ln 0</span> ولا لـ <span dir="ltr">ln(−2)</span>.
- <span dir="ltr">ln 1 = 0</span> و <span dir="ltr">ln e = 1</span>.
- <span dir="ltr">ln(eˣ) = x</span> لكل <span dir="ltr">x</span> حقيقي، و <span dir="ltr">e^(ln x) = x</span> لكل <span dir="ltr">x &gt; 0</span>. مثلًا <span dir="ltr">ln(e³) = 3</span> و <span dir="ltr">e^(ln 7) = 7</span>.
- إشارة <span dir="ltr">ln x</span>: سالبة على <span dir="ltr">]0 ; 1[</span>، معدومة عند <span dir="ltr">1</span>، موجبة على <span dir="ltr">]1 ; +∞[</span>. هذه الملاحظة البسيطة تحل نصف أسئلة الإشارة في البكالوريا.

**مثال (مجموعة التعريف):** عيّن مجموعة تعريف <span dir="ltr">f(x) = ln(2x − 4)</span>.
نشترط <span dir="ltr">2x − 4 &gt; 0</span> أي <span dir="ltr">x &gt; 2</span>، إذن <span dir="ltr">D = ]2 ; +∞[</span>. ابدأ دائمًا بهذه الخطوة، لأن الحلول التي تقع خارجها تُرفض لاحقًا.

## 2. الخواص الجبرية

من أجل كل عددين حقيقيين موجبين تمامًا <span dir="ltr">a</span> و <span dir="ltr">b</span> وكل عدد صحيح <span dir="ltr">n</span>:

- <span dir="ltr">ln(ab) = ln a + ln b</span>
- <span dir="ltr">ln(a / b) = ln a − ln b</span> ، وخاصة <span dir="ltr">ln(1 / b) = −ln b</span>
- <span dir="ltr">ln(aⁿ) = n ln a</span>
- <span dir="ltr">ln(√a) = ½ ln a</span>

**مثال:** اكتب <span dir="ltr">A = ln 12 − ln 3 + 2 ln 2</span> بدلالة <span dir="ltr">ln 2</span>.
<span dir="ltr">ln 12 − ln 3 = ln(12 / 3) = ln 4 = 2 ln 2</span>، إذن <span dir="ltr">A = 2 ln 2 + 2 ln 2 = 4 ln 2</span>. وللتحقق بالآلة الحاسبة: الطرفان يساويان تقريبًا <span dir="ltr">2,773</span>.

قيم تقريبية مفيدة: <span dir="ltr">ln 2 ≈ 0,693</span> ، <span dir="ltr">ln 3 ≈ 1,099</span> ، <span dir="ltr">ln 10 ≈ 2,303</span>.

## 3. المعادلات والمتراجحات

لأن <span dir="ltr">ln</span> مستمرة ومتزايدة تمامًا على <span dir="ltr">]0 ; +∞[</span>، فمن أجل <span dir="ltr">a &gt; 0</span> و <span dir="ltr">b &gt; 0</span>:

- <span dir="ltr">ln a = ln b ⟺ a = b</span>
- <span dir="ltr">ln a &lt; ln b ⟺ a &lt; b</span>

والطريقة ثابتة: **(1)** نعيّن مجال الحل، **(2)** نجمع كل طرف في لوغاريتم واحد، **(3)** نحذف <span dir="ltr">ln</span>، **(4)** نقارن الحلول بالمجال.

**مثال 1:** حل المعادلة <span dir="ltr">ln(x − 1) + ln(x + 1) = ln 3</span>.
المجال: <span dir="ltr">x − 1 &gt; 0</span> و <span dir="ltr">x + 1 &gt; 0</span> أي <span dir="ltr">x &gt; 1</span>. المعادلة تصبح <span dir="ltr">ln((x − 1)(x + 1)) = ln 3</span> أي <span dir="ltr">x² − 1 = 3</span> أي <span dir="ltr">x² = 4</span>. نجد <span dir="ltr">x = 2</span> أو <span dir="ltr">x = −2</span>، والقيمة <span dir="ltr">−2</span> **مرفوضة** لأنها خارج المجال. الحل الوحيد: <span dir="ltr">x = 2</span>.

**مثال 2:** حل المتراجحة <span dir="ltr">ln(2x + 1) ≤ ln(x + 4)</span>.
المجال: <span dir="ltr">x &gt; −½</span> (الشرط الثاني <span dir="ltr">x &gt; −4</span> محقق تلقائيًا). المتراجحة تكافئ <span dir="ltr">2x + 1 ≤ x + 4</span> أي <span dir="ltr">x ≤ 3</span>. بتقاطع النتيجة مع المجال: <span dir="ltr">S = ]−½ ; 3]</span>.

**مثال 3 (تغيير المتغير):** حل <span dir="ltr">(ln x)² − ln x − 2 = 0</span> على <span dir="ltr">]0 ; +∞[</span>.
نضع <span dir="ltr">X = ln x</span>: <span dir="ltr">X² − X − 2 = 0</span> أي <span dir="ltr">(X − 2)(X + 1) = 0</span>. إذن <span dir="ltr">ln x = 2</span> أي <span dir="ltr">x = e²</span>، أو <span dir="ltr">ln x = −1</span> أي <span dir="ltr">x = e⁻¹</span>. انتبه للفرق مع الأسية: هنا **لا نرفض** القيمة السالبة لـ <span dir="ltr">X</span>، لأن <span dir="ltr">ln x</span> يمكن أن يكون سالبًا، بينما <span dir="ltr">eˣ</span> لا يكون سالبًا أبدًا.

**مثال 4 (معادلة أسية):** حل <span dir="ltr">eˣ = 5</span>. نُدخل <span dir="ltr">ln</span> على الطرفين: <span dir="ltr">x = ln 5 ≈ 1,609</span>.

## 4. المشتقة

- <span dir="ltr">(ln x)′ = 1 / x</span> على <span dir="ltr">]0 ; +∞[</span>، وهي موجبة، فالدالة متزايدة تمامًا.
- إذا كانت <span dir="ltr">u</span> قابلة للاشتقاق وموجبة تمامًا على مجال <span dir="ltr">I</span> فإن <span dir="ltr">(ln u)′ = u′ / u</span>.

أمثلة سريعة:

- <span dir="ltr">(ln(x² + 1))′ = 2x / (x² + 1)</span> ، وهي معرّفة على <span dir="ltr">ℝ</span> كلها لأن <span dir="ltr">x² + 1 &gt; 0</span> دائمًا.
- <span dir="ltr">(x ln x − x)′ = ln x + x × (1 / x) − 1 = ln x</span>. هذه النتيجة مهمة: الدالة <span dir="ltr">x ln x − x</span> دالة أصلية لـ <span dir="ltr">ln x</span>، وتُستعمل في حساب المساحات.

## 5. النهايات الواجب حفظها

| النهاية | قيمتها |
|---|---|
| <span dir="ltr">ln x</span> عندما <span dir="ltr">x → +∞</span> | <span dir="ltr">+∞</span> |
| <span dir="ltr">ln x</span> عندما <span dir="ltr">x → 0⁺</span> | <span dir="ltr">−∞</span> |
| <span dir="ltr">ln x / x</span> عندما <span dir="ltr">x → +∞</span> | <span dir="ltr">0</span> |
| <span dir="ltr">x ln x</span> عندما <span dir="ltr">x → 0⁺</span> | <span dir="ltr">0</span> |
| <span dir="ltr">ln(1 + x) / x</span> عندما <span dir="ltr">x → 0</span> | <span dir="ltr">1</span> |

النهاية الثانية تعني بيانيًا أن محور التراتيب مقارب عمودي لمنحنى <span dir="ltr">ln</span>. والقاعدة التي تلخص النهايتين الثالثة والرابعة: **أي قوة لـ x «تتغلب» على اللوغاريتم**، عكس ما رأيناه مع الأسية.

**مثال:** احسب نهاية <span dir="ltr">x − ln x</span> عند <span dir="ltr">+∞</span>.
هذه حالة عدم تعيين <span dir="ltr">∞ − ∞</span>. نُخرج <span dir="ltr">x</span> عاملًا مشتركًا: <span dir="ltr">x − ln x = x(1 − ln x / x)</span>. بما أن <span dir="ltr">ln x / x → 0</span> فالقوس يؤول إلى <span dir="ltr">1</span>، والنهاية <span dir="ltr">+∞</span>.

## 6. المماس عند 1 والمتباينة الشهيرة

المماس لمنحنى <span dir="ltr">ln</span> عند النقطة ذات الفاصلة <span dir="ltr">1</span> معادلته <span dir="ltr">y = x − 1</span>، والمنحنى يقع تحته دائمًا:

<span dir="ltr">ln x ≤ x − 1</span> من أجل كل <span dir="ltr">x &gt; 0</span>، والمساواة عند <span dir="ltr">x = 1</span> فقط.

البرهان بالدالة المساعدة <span dir="ltr">g(x) = x − 1 − ln x</span>: مشتقتها <span dir="ltr">g′(x) = 1 − 1/x = (x − 1) / x</span>، سالبة على <span dir="ltr">]0 ; 1]</span> وموجبة على <span dir="ltr">[1 ; +∞[</span>، فالقيمة الصغرى هي <span dir="ltr">g(1) = 0</span>، إذن <span dir="ltr">g(x) ≥ 0</span>. قارن مع المتباينة <span dir="ltr">eˣ ≥ x + 1</span> في [ملخص درس الدالة الأسية](/ar/advice/mulakhas-al-dala-al-asiya-bac): المنحنيان متناظران بالنسبة إلى المستقيم <span dir="ltr">y = x</span>، وكذلك مماساهما.

## 7. مسائل العتبة في المتتاليات

سؤال متكرر: «عيّن أصغر عدد طبيعي <span dir="ltr">n</span> يحقق <span dir="ltr">0,8ⁿ &lt; 0,01</span>».
نُدخل <span dir="ltr">ln</span> على الطرفين (الدالة متزايدة فلا تتغير جهة المتراجحة): <span dir="ltr">n ln 0,8 &lt; ln 0,01</span>. الآن نقسم على <span dir="ltr">ln 0,8</span>، وهو **سالب** لأن <span dir="ltr">0,8 &lt; 1</span>، **فتنقلب** جهة المتراجحة:

<span dir="ltr">n &gt; ln 0,01 / ln 0,8 ≈ 20,64</span> ، إذن <span dir="ltr">n = 21</span>.

وللتحقق: <span dir="ltr">0,8²⁰ ≈ 0,0115</span> أكبر من <span dir="ltr">0,01</span>، و <span dir="ltr">0,8²¹ ≈ 0,0092</span> أصغر منه. كتابة هذا التحقق تُقنع المصحح وتحميك من خطأ التقريب. ستجد سؤالًا من هذا النوع مع متتالية هندسية أساسها أكبر من 1 في [الموضوع التجريبي 3 للبكالوريا](/ar/bac/math/mock-sujet-3).

## 8. أخطاء شائعة تُفقد النقاط

- **كتابة <span dir="ltr">ln(a + b) = ln a + ln b</span>:** خطأ؛ الخاصية تخص الجداء لا المجموع. تحقق بـ <span dir="ltr">a = b = 1</span>: الطرف الأيسر <span dir="ltr">ln 2 ≈ 0,693</span> والأيمن <span dir="ltr">0</span>.
- **نسيان مجموعة التعريف:** قبول <span dir="ltr">x = −2</span> في المثال 1 يكلّف نصف علامة السؤال.
- **الخلط بين <span dir="ltr">(ln x)²</span> و <span dir="ltr">ln(x²)</span>:** الثانية تساوي <span dir="ltr">2 ln x</span> (من أجل <span dir="ltr">x &gt; 0</span>)، أما الأولى فلا تُبسَّط.
- **عدم قلب المتراجحة عند القسمة على لوغاريتم سالب:** <span dir="ltr">ln 0,5</span> و <span dir="ltr">ln 0,8</span> و <span dir="ltr">ln(1/3)</span> كلها سالبة.
- **الاعتقاد أن <span dir="ltr">ln x</span> موجب دائمًا:** هو سالب على <span dir="ltr">]0 ; 1[</span>.
- **نسيان <span dir="ltr">u′</span> في <span dir="ltr">(ln u)′</span>:** مشتقة <span dir="ltr">ln(3x + 1)</span> هي <span dir="ltr">3 / (3x + 1)</span> وليست <span dir="ltr">1 / (3x + 1)</span>.

## 9. للتدرّب

بعد استيعاب هذا الملخص، طبّقه على مواضيع كاملة: دراسة الدالة <span dir="ltr">ln(x) / x</span> مع المناقشة البيانية وحساب المساحة في [الموضوع التجريبي 4](/ar/bac/math/mock-sujet-4)، والدالة <span dir="ltr">x − 1 − ln(x) / x</span> مع الدالة المساعدة والمستقيم المقارب المائل في [الموضوع التجريبي 5](/ar/bac/math/mock-sujet-5)، والمتتاليات مع اللوغاريتم في [الموضوع التجريبي 1](/ar/bac/math/mock-sujet-1). وإذا شعرت بأن خطوات دراسة الدالة نفسها غير واضحة، فارجع إلى [منهجية دراسة دالة ناطقة في البكالوريا](/ar/advice/manhajiyat-dirasat-dala-natiqa-bac) قبل ذلك. حلّ كل موضوع في الوقت المحدد ثم قارن تحريرك بسلّم التنقيط سطرًا سطرًا.
