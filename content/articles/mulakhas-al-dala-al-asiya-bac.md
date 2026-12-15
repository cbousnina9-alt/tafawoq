---
title: "ملخص درس الدالة الأسية للسنة الثالثة ثانوي: الخواص والمشتقة والنهايات مع أمثلة محلولة"
description: "ملخص شامل لدرس الدالة الأسية في البكالوريا: التعريف والخواص الجبرية، حل المعادلات والمتراجحات، مشتقة e^u، النهايات الشهيرة، المتباينة e^x ≥ x + 1، أمثلة محلولة وأخطاء شائعة."
category: advice
lang: ar
date: 2026-12-15
---

الدالة الأسية حاضرة في كل موضوع بكالوريا تقريبًا في الشعب العلمية: إما في تمرين الدوال الكبير، وإما في تمرين المتتاليات، وإما في معادلة تفاضلية. وهي تُدرَّس عادة في الفصل الثاني من السنة الثالثة ثانوي، بعد النهايات والاشتقاقية. هذا الملخص يجمع ما يجب حفظه وما يجب فهمه، ويرفق كل قاعدة بمثال محلول، ثم يختم بالأخطاء التي تُفقد التلاميذ النقاط كل سنة.

## 1. التعريف وأول النتائج

الدالة الأسية هي الدالة الوحيدة <span dir="ltr">f</span> القابلة للاشتقاق على <span dir="ltr">ℝ</span> التي تحقق <span dir="ltr">f′ = f</span> و <span dir="ltr">f(0) = 1</span>. نرمز لها بـ <span dir="ltr">x ↦ eˣ</span> (أو <span dir="ltr">exp(x)</span>)، والعدد <span dir="ltr">e = e¹ ≈ 2,718</span>.

نتائج مباشرة يجب أن تكون حاضرة في ذهنك دائمًا:

- <span dir="ltr">eˣ &gt; 0</span> من أجل كل عدد حقيقي <span dir="ltr">x</span>. لذلك فالمعادلة <span dir="ltr">eˣ = 0</span> **ليس لها حل**، والمعادلة <span dir="ltr">eˣ = −3</span> كذلك.
- <span dir="ltr">e⁰ = 1</span> و <span dir="ltr">e¹ = e</span>.
- الدالة الأسية متزايدة تمامًا على <span dir="ltr">ℝ</span> لأن مشتقتها <span dir="ltr">eˣ</span> موجبة تمامًا.

## 2. الخواص الجبرية

من أجل كل عددين حقيقيين <span dir="ltr">a</span> و <span dir="ltr">b</span> وكل عدد صحيح <span dir="ltr">n</span>:

- <span dir="ltr">eᵃ⁺ᵇ = eᵃ × eᵇ</span>
- <span dir="ltr">e⁻ᵃ = 1 / eᵃ</span>
- <span dir="ltr">eᵃ⁻ᵇ = eᵃ / eᵇ</span>
- <span dir="ltr">(eᵃ)ⁿ = eⁿᵃ</span>، ومنه مثلًا <span dir="ltr">e²ˣ = (eˣ)²</span>

**مثال:** بسّط <span dir="ltr">A = e³ˣ × e⁻ˣ / eˣ⁺¹</span>.
نجمع الأسس: <span dir="ltr">3x − x − (x + 1) = x − 1</span>، إذن <span dir="ltr">A = eˣ⁻¹</span>.

الخاصية <span dir="ltr">e²ˣ = (eˣ)²</span> هي مفتاح المعادلات من الشكل «كثير حدود في <span dir="ltr">eˣ</span>»، كما سنرى.

## 3. المعادلات والمتراجحات

لأن الدالة الأسية متزايدة تمامًا ومستمرة:

- <span dir="ltr">eᵃ = eᵇ ⟺ a = b</span>
- <span dir="ltr">eᵃ &lt; eᵇ ⟺ a &lt; b</span>

**مثال 1:** حل في <span dir="ltr">ℝ</span> المعادلة <span dir="ltr">e^(x²) = e^(3x − 2)</span>.
تكافئ <span dir="ltr">x² = 3x − 2</span>، أي <span dir="ltr">x² − 3x + 2 = 0</span>، أي <span dir="ltr">(x − 1)(x − 2) = 0</span>. الحلان: <span dir="ltr">x = 1</span> أو <span dir="ltr">x = 2</span>.

**مثال 2:** حل المتراجحة <span dir="ltr">e^(2x − 1) ≤ e^(x + 3)</span>.
تكافئ <span dir="ltr">2x − 1 ≤ x + 3</span>، أي <span dir="ltr">x ≤ 4</span>. مجموعة الحلول <span dir="ltr">]−∞ ; 4]</span>.

**مثال 3 (تغيير المتغير):** حل <span dir="ltr">e²ˣ + eˣ − 2 = 0</span>.
نضع <span dir="ltr">X = eˣ</span> مع <span dir="ltr">X &gt; 0</span>: تصبح <span dir="ltr">X² + X − 2 = 0</span>، أي <span dir="ltr">(X − 1)(X + 2) = 0</span>. الحل <span dir="ltr">X = −2</span> **مرفوض** لأن <span dir="ltr">eˣ &gt; 0</span>، ويبقى <span dir="ltr">eˣ = 1</span> أي <span dir="ltr">x = 0</span>.

لاحظ أن عبارة «مرفوض لأن <span dir="ltr">eˣ &gt; 0</span>» يُخصَّص لها جزء من النقطة في سلّم التنقيط، فلا تحذفها. وعندما تحصل على قيمة مثل <span dir="ltr">eˣ = 2</span> فالحل هو <span dir="ltr">x = ln 2</span>، وهذا يأتي بعد درس الدالة اللوغاريتمية.

## 4. المشتقة

- <span dir="ltr">(eˣ)′ = eˣ</span>
- إذا كانت <span dir="ltr">u</span> قابلة للاشتقاق على مجال <span dir="ltr">I</span> فإن <span dir="ltr">(e^u)′ = u′ × e^u</span>.

أمثلة سريعة:

- <span dir="ltr">(e⁻ˣ)′ = −e⁻ˣ</span>
- <span dir="ltr">(e^(x²))′ = 2x e^(x²)</span>
- <span dir="ltr">((2x − 1)e⁻ˣ)′ = 2e⁻ˣ − (2x − 1)e⁻ˣ = (3 − 2x)e⁻ˣ</span>

في المثال الأخير، بما أن <span dir="ltr">e⁻ˣ &gt; 0</span> فإشارة المشتقة هي إشارة <span dir="ltr">3 − 2x</span>: الدالة متزايدة على <span dir="ltr">]−∞ ; 3/2]</span> ومتناقصة على <span dir="ltr">[3/2 ; +∞[</span>. هذه هي الحيلة الأساسية: **أخرج الأسية عاملًا مشتركًا**، فتبقى إشارة عبارة بسيطة.

## 5. النهايات الواجب حفظها

| النهاية | قيمتها |
|---|---|
| <span dir="ltr">eˣ</span> عندما <span dir="ltr">x → +∞</span> | <span dir="ltr">+∞</span> |
| <span dir="ltr">eˣ</span> عندما <span dir="ltr">x → −∞</span> | <span dir="ltr">0</span> |
| <span dir="ltr">eˣ / x</span> عندما <span dir="ltr">x → +∞</span> | <span dir="ltr">+∞</span> |
| <span dir="ltr">x eˣ</span> عندما <span dir="ltr">x → −∞</span> | <span dir="ltr">0</span> |
| <span dir="ltr">(eˣ − 1) / x</span> عندما <span dir="ltr">x → 0</span> | <span dir="ltr">1</span> |

ومنها: <span dir="ltr">x e⁻ˣ → 0</span> عندما <span dir="ltr">x → +∞</span>، لأن <span dir="ltr">x e⁻ˣ = x / eˣ</span>. القاعدة التي تلخص كل هذا: **الأسية «تتغلب» على أي قوة لـ x** عند اللانهاية.

**مثال:** احسب نهاية <span dir="ltr">(x² + 1)e⁻ˣ</span> عند <span dir="ltr">+∞</span> ثم عند <span dir="ltr">−∞</span>.

- عند <span dir="ltr">+∞</span>: نكتب <span dir="ltr">x²e⁻ˣ + e⁻ˣ = x² / eˣ + e⁻ˣ</span>، والحدّان يؤولان إلى <span dir="ltr">0</span>، فالنهاية <span dir="ltr">0</span>: محور الفواصل مقارب أفقي.
- عند <span dir="ltr">−∞</span>: <span dir="ltr">x² + 1 → +∞</span> و <span dir="ltr">e⁻ˣ → +∞</span>، فالنهاية <span dir="ltr">+∞</span> (جداء لا حالة عدم تعيين فيه).

**مثال:** احسب نهاية <span dir="ltr">(e²ˣ − 1) / x</span> عند <span dir="ltr">0</span>.
نكتبها <span dir="ltr">2 × (e²ˣ − 1) / (2x)</span>، وبوضع <span dir="ltr">t = 2x → 0</span> نجد النهاية <span dir="ltr">2 × 1 = 2</span>.

## 6. المماس عند 0 والمتباينة الشهيرة

المماس للمنحنى الممثل لـ <span dir="ltr">eˣ</span> عند النقطة ذات الفاصلة <span dir="ltr">0</span> معادلته <span dir="ltr">y = x + 1</span>. والمنحنى يقع دائمًا فوق هذا المماس، أي:

<span dir="ltr">eˣ ≥ x + 1</span> من أجل كل <span dir="ltr">x</span>، والمساواة عند <span dir="ltr">x = 0</span> فقط.

البرهان سؤال كلاسيكي في البكالوريا: ندرس الدالة المساعدة <span dir="ltr">g(x) = eˣ − x − 1</span>. مشتقتها <span dir="ltr">g′(x) = eˣ − 1</span> سالبة قبل <span dir="ltr">0</span> وموجبة بعده، فـ <span dir="ltr">g</span> تبلغ قيمتها الصغرى عند <span dir="ltr">0</span>، و <span dir="ltr">g(0) = 0</span>، إذن <span dir="ltr">g(x) ≥ 0</span>. هذه الدالة المساعدة بالذات هي الجزء الأول من [فرض الفصل الثاني في الدالة الأسية للسنة الثالثة ثانوي](/ar/3as/math/test-t2-1)، حيث تُستعمل بعد ذلك لتحديد إشارة مشتقة دالة أخرى.

## 7. خطوات دراسة دالة أسية في البكالوريا

1. **مجموعة التعريف:** غالبًا <span dir="ltr">ℝ</span>، إلا إذا وُجد مقام.
2. **النهايات:** حدّد هل هناك حالة عدم تعيين من الشكل <span dir="ltr">∞ × 0</span> أو <span dir="ltr">∞ − ∞</span>، ثم أخرج عاملًا مشتركًا لتعود إلى نهاية شهيرة.
3. **المشتقة:** اكتبها على الشكل <span dir="ltr">e^(…) × (عبارة بسيطة)</span> أو استعمل الدالة المساعدة التي يقترحها الموضوع.
4. **المستقيم المقارب المائل:** إذا كانت <span dir="ltr">f(x) = ax + b + h(x)</span> مع <span dir="ltr">h(x) → 0</span>، فالمستقيم <span dir="ltr">y = ax + b</span> مقارب، والوضع النسبي يُقرأ من إشارة <span dir="ltr">h(x)</span>.
5. **حصر حل المعادلة <span dir="ltr">f(x) = 0</span>:** مبرهنة القيم المتوسطة، مع حساب القيم بالآلة الحاسبة وكتابة التقريب صراحة.

الخطوات نفسها مشروحة بالتفصيل على دالة ناطقة في مقال [منهجية دراسة دالة ناطقة في البكالوريا](/ar/advice/manhajiyat-dirasat-dala-natiqa-bac)، والفرق الوحيد هنا هو النهايات الشهيرة للأسية.

## 8. أخطاء شائعة تُفقد النقاط

- **كتابة <span dir="ltr">eᵃ⁺ᵇ = eᵃ + eᵇ</span>:** خطأ؛ الصحيح جداء وليس مجموعًا. تحقّق بـ <span dir="ltr">a = b = 0</span>: الطرف الأيسر <span dir="ltr">1</span> والأيمن <span dir="ltr">2</span>.
- **نسيان إشارة الناقص في <span dir="ltr">(e⁻ˣ)′ = −e⁻ˣ</span>:** وهو أكثر خطأ يقلب جدول التغيرات كله.
- **قبول الحل <span dir="ltr">eˣ = −2</span>:** يجب رفضه وتعليل الرفض.
- **اعتبار <span dir="ltr">(x + 2)e⁻ˣ</span> عند <span dir="ltr">+∞</span> «لا نهاية × صفر = صفر» دون تبرير:** اكتب <span dir="ltr">x / eˣ + 2 / eˣ</span> واستشهد بالنهاية الشهيرة.
- **الخلط بين <span dir="ltr">e^(x²)</span> و <span dir="ltr">(eˣ)² = e²ˣ</span>:** الأولى مشتقتها <span dir="ltr">2x e^(x²)</span> والثانية <span dir="ltr">2e²ˣ</span>.
- **تقريب سيئ للأعداد:** <span dir="ltr">e ≈ 2,718</span> و <span dir="ltr">e⁻¹ ≈ 0,368</span> و <span dir="ltr">e² ≈ 7,389</span>؛ احسب بالآلة ولا تقرّب في منتصف الحساب.

## 9. للتدرّب

ابدأ بـ [فرض الدالة الأسية: معادلات ونهايات ودالة مساعدة ومستقيم مقارب مائل](/ar/3as/math/test-t2-1)، ثم انتقل إلى نموذجي البكالوريا التجريبيين اللذين يتضمنان دالة أسية كاملة: [الموضوع التجريبي 2](/ar/bac/math/mock-sujet-2) و[الموضوع التجريبي 3](/ar/bac/math/mock-sujet-3). حلّ كل موضوع على ورقة في الوقت المحدد قبل أن تفتح الحل المفصّل، ثم قارن تحريرك بسلّم التنقيط سطرًا سطرًا.
