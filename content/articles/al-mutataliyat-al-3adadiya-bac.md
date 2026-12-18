---
title: "ملخص درس المتتاليات العددية في البكالوريا: الحسابية والهندسية، البرهان بالتراجع والمتتالية المساعدة مع أمثلة محلولة"
description: "ملخص منظم لدرس المتتاليات العددية للسنة الثالثة ثانوي: المتتالية الحسابية والهندسية، الحد العام والمجموع، اتجاه التغير، البرهان بالتراجع، نهاية qⁿ، المتتالية المساعدة لعلاقة تراجعية، مع مثال بكالوريا محلول وأخطاء شائعة."
category: advice
lang: ar
date: 2026-12-18
---

تمرين المتتاليات حاضر في موضوع البكالوريا للشعب العلمية كل سنة تقريبًا، وغالبًا ما يكون من أربع أو خمس نقاط. والخبر الجيد أن أسئلته متشابهة إلى حد كبير: حساب حدود أولى، برهان بالتراجع، اتجاه تغير، متتالية مساعدة هندسية، حد عام، نهاية، ثم مجموع. من يتقن هذه الخطوات بالترتيب يضمن معظم نقاط التمرين. في هذا الملخص نراجع القواعد الأساسية، ثم نحل تمرينًا كاملًا بالطريقة المطلوبة في ورقة الامتحان، ونختم بالأخطاء التي تتكرر في التصحيح.

## 1. المتتالية الحسابية

نقول إن <span dir="ltr">(uₙ)</span> متتالية حسابية أساسها <span dir="ltr">r</span> إذا كان من أجل كل عدد طبيعي <span dir="ltr">n</span>:

<span dir="ltr">uₙ₊₁ = uₙ + r</span>

- **لإثبات أنها حسابية:** نحسب <span dir="ltr">uₙ₊₁ − uₙ</span> ونبيّن أنه عدد ثابت لا يتعلق بـ <span dir="ltr">n</span>.
- **الحد العام:** <span dir="ltr">uₙ = u₀ + n·r</span>، وبصفة عامة <span dir="ltr">uₙ = uₚ + (n − p)·r</span>.
- **المجموع:** مجموع حدود متعاقبة = (عدد الحدود) × (الحد الأول + الحد الأخير) ÷ 2.
- **اتجاه التغير:** إذا كان <span dir="ltr">r &gt; 0</span> فهي متزايدة تمامًا، وإذا كان <span dir="ltr">r &lt; 0</span> فهي متناقصة تمامًا.

**مثال 1:** <span dir="ltr">(uₙ)</span> متتالية حسابية فيها <span dir="ltr">u₃ = 11</span> و <span dir="ltr">u₇ = 23</span>. عيّن أساسها وحدّها الأول، ثم احسب <span dir="ltr">S = u₀ + u₁ + … + u₂₀</span>.

- <span dir="ltr">u₇ = u₃ + 4r</span> أي <span dir="ltr">23 = 11 + 4r</span>، ومنه <span dir="ltr">r = 3</span>.
- <span dir="ltr">u₃ = u₀ + 3r</span> أي <span dir="ltr">11 = u₀ + 9</span>، ومنه <span dir="ltr">u₀ = 2</span>، والحد العام <span dir="ltr">uₙ = 2 + 3n</span>.
- <span dir="ltr">u₂₀ = 2 + 60 = 62</span>. عدد الحدود من <span dir="ltr">u₀</span> إلى <span dir="ltr">u₂₀</span> هو <span dir="ltr">21</span> حدًا (وليس 20!).
- <span dir="ltr">S = 21 × (2 + 62) ÷ 2 = 21 × 32 = 672</span>.

## 2. المتتالية الهندسية

نقول إن <span dir="ltr">(vₙ)</span> متتالية هندسية أساسها <span dir="ltr">q</span> إذا كان من أجل كل <span dir="ltr">n</span>:

<span dir="ltr">vₙ₊₁ = q·vₙ</span>

- **لإثبات أنها هندسية:** نكتب <span dir="ltr">vₙ₊₁</span> بدلالة <span dir="ltr">vₙ</span> ونصل إلى الشكل <span dir="ltr">vₙ₊₁ = q·vₙ</span> حيث <span dir="ltr">q</span> عدد ثابت.
- **الحد العام:** <span dir="ltr">vₙ = v₀ × qⁿ</span>، وبصفة عامة <span dir="ltr">vₙ = vₚ × qⁿ⁻ᵖ</span>.
- **المجموع** (من أجل <span dir="ltr">q ≠ 1</span>): مجموع حدود متعاقبة = الحد الأول × <span dir="ltr">(1 − q^N) / (1 − q)</span>، حيث <span dir="ltr">N</span> عدد الحدود.

**مثال 2:** <span dir="ltr">(wₙ)</span> هندسية حدها الأول <span dir="ltr">w₀ = 3</span> وأساسها <span dir="ltr">q = 2</span>. احسب <span dir="ltr">w₉</span> والمجموع <span dir="ltr">w₀ + w₁ + … + w₉</span>.

- <span dir="ltr">w₉ = 3 × 2⁹ = 3 × 512 = 1536</span>.
- عدد الحدود <span dir="ltr">10</span>، إذن المجموع <span dir="ltr">= 3 × (1 − 2¹⁰) / (1 − 2) = 3 × (2¹⁰ − 1) = 3 × 1023 = 3069</span>.

## 3. نهاية المتتالية الهندسية

نهاية <span dir="ltr">qⁿ</span> لما <span dir="ltr">n</span> يؤول إلى <span dir="ltr">+∞</span> تتوقف على قيمة <span dir="ltr">q</span>:

| قيمة الأساس | نهاية <span dir="ltr">qⁿ</span> |
|---|---|
| <span dir="ltr">q &gt; 1</span> | <span dir="ltr">+∞</span> |
| <span dir="ltr">q = 1</span> | <span dir="ltr">1</span> |
| <span dir="ltr">−1 &lt; q &lt; 1</span> | <span dir="ltr">0</span> |
| <span dir="ltr">q ≤ −1</span> | ليس لها نهاية |

ومنه نستنتج نهاية <span dir="ltr">vₙ = v₀ × qⁿ</span>، ثم نهاية المجموع: إذا كان <span dir="ltr">−1 &lt; q &lt; 1</span> فإن <span dir="ltr">q^N</span> يؤول إلى <span dir="ltr">0</span>، فيؤول المجموع إلى <span dir="ltr">v₀ / (1 − q)</span>.

## 4. البرهان بالتراجع

نستعمله لإثبات خاصية <span dir="ltr">P(n)</span> صحيحة من أجل كل عدد طبيعي <span dir="ltr">n</span> (مثل: <span dir="ltr">uₙ &lt; 6</span>). وله ثلاث خطوات لا تُحذف أي منها:

1. **التحقق:** نتحقق أن <span dir="ltr">P(0)</span> صحيحة.
2. **الوراثة:** نفرض أن <span dir="ltr">P(n)</span> صحيحة من أجل عدد طبيعي <span dir="ltr">n</span>، ونبرهن أن <span dir="ltr">P(n + 1)</span> صحيحة.
3. **الخلاصة:** حسب مبدأ البرهان بالتراجع، <span dir="ltr">P(n)</span> صحيحة من أجل كل عدد طبيعي <span dir="ltr">n</span>.

## 5. اتجاه التغير والتقارب

- ندرس إشارة الفرق <span dir="ltr">uₙ₊₁ − uₙ</span>: موجب يعني متزايدة، سالب يعني متناقصة.
- إذا كانت الحدود موجبة تمامًا يمكن مقارنة <span dir="ltr">uₙ₊₁ / uₙ</span> بالعدد <span dir="ltr">1</span>.
- **مبرهنة مهمة:** كل متتالية متزايدة ومحدودة من الأعلى متقاربة، وكل متتالية متناقصة ومحدودة من الأسفل متقاربة. هذه المبرهنة تعطي وجود النهاية فقط، أما قيمتها فنحصل عليها عادة من الحد العام.

## 6. تمرين بكالوريا محلول: علاقة تراجعية ومتتالية مساعدة

**النص:** نعتبر المتتالية <span dir="ltr">(uₙ)</span> المعرفة بـ <span dir="ltr">u₀ = 2</span> ومن أجل كل عدد طبيعي <span dir="ltr">n</span>: <span dir="ltr">uₙ₊₁ = ½·uₙ + 3</span>.

**1) احسب <span dir="ltr">u₁</span> و <span dir="ltr">u₂</span>.**
<span dir="ltr">u₁ = ½ × 2 + 3 = 4</span> و <span dir="ltr">u₂ = ½ × 4 + 3 = 5</span>.

**2) برهن بالتراجع أن <span dir="ltr">uₙ &lt; 6</span> من أجل كل <span dir="ltr">n</span>.**

- التحقق: <span dir="ltr">u₀ = 2 &lt; 6</span>، الخاصية صحيحة من أجل <span dir="ltr">n = 0</span>.
- الوراثة: نفرض <span dir="ltr">uₙ &lt; 6</span>. نضرب في <span dir="ltr">½</span> (عدد موجب فلا يتغير اتجاه المتباينة): <span dir="ltr">½·uₙ &lt; 3</span>، ثم نضيف <span dir="ltr">3</span>: <span dir="ltr">uₙ₊₁ &lt; 6</span>.
- الخلاصة: <span dir="ltr">uₙ &lt; 6</span> من أجل كل عدد طبيعي <span dir="ltr">n</span>.

**3) ادرس اتجاه تغير <span dir="ltr">(uₙ)</span>.**
<span dir="ltr">uₙ₊₁ − uₙ = −½·uₙ + 3 = ½(6 − uₙ)</span>. وبما أن <span dir="ltr">uₙ &lt; 6</span> فإن الفرق موجب تمامًا، إذن <span dir="ltr">(uₙ)</span> **متزايدة تمامًا**. وهي محدودة من الأعلى بـ <span dir="ltr">6</span>، إذن هي **متقاربة**.

**4) نضع <span dir="ltr">vₙ = uₙ − 6</span>. بيّن أن <span dir="ltr">(vₙ)</span> هندسية.**
<span dir="ltr">vₙ₊₁ = uₙ₊₁ − 6 = ½·uₙ + 3 − 6 = ½·uₙ − 3 = ½(uₙ − 6) = ½·vₙ</span>.
إذن <span dir="ltr">(vₙ)</span> هندسية أساسها <span dir="ltr">q = ½</span> وحدها الأول <span dir="ltr">v₀ = 2 − 6 = −4</span>.

من أين جاء العدد 6؟ هو حل المعادلة <span dir="ltr">ℓ = ½·ℓ + 3</span>، أي العدد الذي «لا يتغير» بالعلاقة التراجعية. هذه الفكرة تساعدك على فهم المتتالية المساعدة، لكن في الامتحان تُعطى لك عادة جاهزة.

**5) اكتب <span dir="ltr">vₙ</span> ثم <span dir="ltr">uₙ</span> بدلالة <span dir="ltr">n</span>، واستنتج النهاية.**
<span dir="ltr">vₙ = −4 × (½)ⁿ</span>، ومنه <span dir="ltr">uₙ = vₙ + 6 = 6 − 4 × (½)ⁿ</span>.
تحقق سريع: من أجل <span dir="ltr">n = 2</span> نجد <span dir="ltr">6 − 4 × ¼ = 5</span>، وهو <span dir="ltr">u₂</span> فعلًا.
بما أن <span dir="ltr">−1 &lt; ½ &lt; 1</span> فإن <span dir="ltr">(½)ⁿ</span> يؤول إلى <span dir="ltr">0</span>، إذن <span dir="ltr">lim uₙ = 6</span>.

**6) احسب <span dir="ltr">Sₙ = v₀ + v₁ + … + vₙ</span> ثم <span dir="ltr">Tₙ = u₀ + u₁ + … + uₙ</span>.**
عدد الحدود <span dir="ltr">n + 1</span>:
<span dir="ltr">Sₙ = −4 × (1 − (½)ⁿ⁺¹) / (1 − ½) = −8(1 − (½)ⁿ⁺¹)</span>.
وبما أن <span dir="ltr">uₖ = vₖ + 6</span> فإن <span dir="ltr">Tₙ = Sₙ + 6(n + 1)</span>.
تحقق من أجل <span dir="ltr">n = 4</span>: <span dir="ltr">S₄ = −8 × (1 − 1/32) = −31/4</span>، وهو فعلًا مجموع <span dir="ltr">−4 − 2 − 1 − ½ − ¼</span>.

## 7. أخطاء شائعة وتصحيحها

- **الخطأ في عدد الحدود:** من <span dir="ltr">u₀</span> إلى <span dir="ltr">uₙ</span> يوجد <span dir="ltr">n + 1</span> حدًا، ومن <span dir="ltr">uₚ</span> إلى <span dir="ltr">uₙ</span> يوجد <span dir="ltr">n − p + 1</span> حدًا. هذا أكثر خطأ يُفقد نقطة المجموع.
- **نسيان أن الحد الأول قد يكون <span dir="ltr">u₁</span>:** إذا بدأت المتتالية من <span dir="ltr">u₁</span> فالحد العام <span dir="ltr">uₙ = u₁ + (n − 1)·r</span> أو <span dir="ltr">uₙ = u₁ × qⁿ⁻¹</span>.
- **برهان بالتراجع ناقص:** حذف خطوة التحقق، أو استعمال المطلوب في الوراثة بدل الانطلاق من الفرضية.
- **الخلط بين الحسابية والهندسية في الإثبات:** للحسابية نحسب الفرق، وللهندسية نكتب <span dir="ltr">vₙ₊₁ = q·vₙ</span>. لا يكفي حساب ثلاثة حدود والملاحظة.
- **استنتاج خاطئ من الرتابة وحدها:** «متزايدة إذن نهايتها <span dir="ltr">+∞</span>» خطأ؛ المتتالية في المثال متزايدة ونهايتها <span dir="ltr">6</span>.
- **نهاية <span dir="ltr">qⁿ</span> مع أساس سالب:** إذا كان <span dir="ltr">q = −2</span> فليس لـ <span dir="ltr">qⁿ</span> نهاية، ولا تؤول إلى <span dir="ltr">−∞</span>.

## 8. كيف تتدرّب؟

احفظ الجدول والقواعد أولًا، ثم حلّ تمرينًا كاملًا في 40 دقيقة دون النظر إلى الحل، وقارن عملك بالحل المفصل وسلّم التنقيط:

- [اختبار الفصل الأول: متتالية هندسية، الحد العام والنهاية والمجموع](/ar/3as/math/exam-t1-1)
- [اختبار الفصل الأول (النموذج 3): متتالية حسابية-هندسية ومتتالية مساعدة](/ar/3as/math/exam-t1-3)
- [اختبار الفصل الأول (النموذج 4): المتتالية الحسابية، الحد العام والمجموع](/ar/3as/math/exam-t1-4)
- [فرض الفصل الأول (النموذج 3): علاقة تراجعية والبرهان بالتراجع](/ar/3as/math/test-t1-3)

وبعد المتتاليات، يمكنك مراجعة [ملخص درس الدالة الأسية](/ar/advice/mulakhas-al-dala-al-asiya-bac)، لأن تمارين البكالوريا كثيرًا ما تربط بين الدرسين.
