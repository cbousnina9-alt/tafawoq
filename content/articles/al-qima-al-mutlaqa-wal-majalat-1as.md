---
title: "ملخص درس المجالات والقيمة المطلقة للسنة الأولى ثانوي: التقاطع والاتحاد، المسافة، المعادلات والمتراجحات مع أمثلة محلولة وأخطاء شائعة"
description: "ملخص منظم لدرس المجالات والقيمة المطلقة في السنة الأولى ثانوي: كتابة المجالات وتمثيلها، التقاطع والاتحاد، تعريف القيمة المطلقة والمسافة على مستقيم، حل |x − a| = r و |x − a| ≤ r و |x − a| ≥ r، المركز ونصف القطر، أمثلة محلولة وأخطاء شائعة."
category: advice
lang: ar
date: 2026-12-19
---

أول ما يدرسه تلميذ السنة الأولى ثانوي في الرياضيات هو مجموعات الأعداد، ثم **المجالات** و**القيمة المطلقة**. يبدو الدرس بسيطًا في البداية، لكنه يُستعمل بعد ذلك في كل شيء تقريبًا: مجموعة تعريف دالة، حل المتراجحات، الحصر والتقريب، وحتى دراسة الدوال في السنوات القادمة. وفي الفروض والاختبارات الفصلية يكاد لا يغيب تمرين «عيّن تقاطع واتحاد مجالين» أو «حل المتراجحة |x − a| ≤ r». في هذا الملخص نراجع القواعد، ونحل أمثلة كاملة بالطريقة المطلوبة في ورقة الامتحان، ثم نقف عند الأخطاء الأكثر تكرارًا.

## 1. المجالات: الكتابة والتمثيل

المجال هو مجموعة كل الأعداد الحقيقية المحصورة بين عددين (أو الأكبر من عدد، أو الأصغر منه). نكتب المجالات كما يلي، حيث <span dir="ltr">a &lt; b</span>:

| الكتابة بالمتراجحة | الكتابة بالمجال | ملاحظة |
|---|---|---|
| <span dir="ltr">a ≤ x ≤ b</span> | <span dir="ltr">[a ; b]</span> | مغلق: الطرفان ينتميان |
| <span dir="ltr">a &lt; x &lt; b</span> | <span dir="ltr">]a ; b[</span> | مفتوح: الطرفان لا ينتميان |
| <span dir="ltr">a ≤ x &lt; b</span> | <span dir="ltr">[a ; b[</span> | نصف مفتوح |
| <span dir="ltr">x ≥ a</span> | <span dir="ltr">[a ; +∞[</span> | اللانهاية مفتوحة دائمًا |
| <span dir="ltr">x &lt; b</span> | <span dir="ltr">]−∞ ; b[</span> | |

عند التمثيل على مستقيم مدرّج، نلوّن الجزء المعني، ونرسم القوس متجهًا نحو الداخل للطرف المنتمي، ونحو الخارج للطرف غير المنتمي.

### التقاطع والاتحاد

- **التقاطع** <span dir="ltr">I ∩ J</span>: الأعداد التي تنتمي إلى المجالين **معًا** (الجزء الملوّن مرتين).
- **الاتحاد** <span dir="ltr">I ∪ J</span>: الأعداد التي تنتمي إلى **أحدهما على الأقل**.

**مثال 1:** <span dir="ltr">I = [−2 ; 5[</span> و <span dir="ltr">J = ]1 ; 7]</span>.

- نمثل المجالين على المستقيم نفسه بلونين مختلفين.
- الجزء المشترك يبدأ بعد <span dir="ltr">1</span> (لأن <span dir="ltr">1</span> لا ينتمي إلى <span dir="ltr">J</span>) وينتهي قبل <span dir="ltr">5</span> (لأن <span dir="ltr">5</span> لا ينتمي إلى <span dir="ltr">I</span>): <span dir="ltr">I ∩ J = ]1 ; 5[</span>.
- الاتحاد يغطي كل الأعداد من <span dir="ltr">−2</span> إلى <span dir="ltr">7</span>: <span dir="ltr">I ∪ J = [−2 ; 7]</span>، فالطرف <span dir="ltr">−2</span> ينتمي إلى <span dir="ltr">I</span> والطرف <span dir="ltr">7</span> ينتمي إلى <span dir="ltr">J</span>.

**قاعدة عملية:** في التقاطع نأخذ **أكبر الطرفين الأيسرين** و**أصغر الطرفين الأيمنين**، ونحتفظ بحالة القوس (مفتوح أو مغلق) الخاصة بالطرف الذي اخترناه. وإذا تجاوز الطرف الأيسر الطرف الأيمن كان التقاطع خاليًا، مثل <span dir="ltr">[1 ; 2] ∩ [3 ; 4] = ∅</span>.

## 2. القيمة المطلقة

القيمة المطلقة لعدد حقيقي <span dir="ltr">x</span>، ونرمز لها <span dir="ltr">|x|</span>، هي:

- <span dir="ltr">|x| = x</span> إذا كان <span dir="ltr">x ≥ 0</span>،
- <span dir="ltr">|x| = −x</span> إذا كان <span dir="ltr">x &lt; 0</span>.

إذن القيمة المطلقة **موجبة دائمًا**: <span dir="ltr">|7| = 7</span> و <span dir="ltr">|−7| = 7</span> و <span dir="ltr">|0| = 0</span>.

### المعنى الهندسي: المسافة

إذا كانت <span dir="ltr">A</span> و <span dir="ltr">B</span> نقطتين فاصلتاهما <span dir="ltr">a</span> و <span dir="ltr">b</span> على مستقيم مدرج، فإن المسافة بينهما هي:

<span dir="ltr">AB = |b − a| = |a − b|</span>

وبصفة خاصة، <span dir="ltr">|x − a|</span> هي **المسافة بين العدد x والعدد a**، و <span dir="ltr">|x + a| = |x − (−a)|</span> هي المسافة بين <span dir="ltr">x</span> و <span dir="ltr">−a</span>. هذه الفكرة هي مفتاح الدرس كله.

### خواص مفيدة

- <span dir="ltr">|−x| = |x|</span> و <span dir="ltr">|a × b| = |a| × |b|</span>.
- <span dir="ltr">√(x²) = |x|</span> (وليس <span dir="ltr">x</span> دائمًا).
- **انتبه:** <span dir="ltr">|a + b|</span> لا يساوي دائمًا <span dir="ltr">|a| + |b|</span>؛ مثلًا <span dir="ltr">|3 + (−5)| = 2</span> بينما <span dir="ltr">|3| + |−5| = 8</span>. القاعدة الصحيحة هي <span dir="ltr">|a + b| ≤ |a| + |b|</span>.

**مثال 2:** بسّط <span dir="ltr">A = |√2 − 2| + |√2 − 1|</span>.

- <span dir="ltr">√2 ≈ 1,41</span>، إذن <span dir="ltr">√2 − 2 &lt; 0</span>، ومنه <span dir="ltr">|√2 − 2| = 2 − √2</span>.
- و <span dir="ltr">√2 − 1 &gt; 0</span>، ومنه <span dir="ltr">|√2 − 1| = √2 − 1</span>.
- <span dir="ltr">A = 2 − √2 + √2 − 1 = 1</span>.

الطريقة دائمًا: **ندرس إشارة ما بداخل القيمة المطلقة أولًا**، ثم نحذفها.

## 3. المعادلات والمتراجحات بالقيمة المطلقة

ليكن <span dir="ltr">r</span> عددًا موجبًا تمامًا. نترجم كل حالة إلى مسافة:

- <span dir="ltr">|x − a| = r</span>: المسافة بين x و a تساوي r، إذن <span dir="ltr">x = a − r</span> أو <span dir="ltr">x = a + r</span>.
- <span dir="ltr">|x − a| ≤ r</span>: العدد x قريب من a بمسافة لا تتجاوز r، إذن <span dir="ltr">x ∈ [a − r ; a + r]</span>.
- <span dir="ltr">|x − a| ≥ r</span>: العدد x بعيد عن a بمسافة r على الأقل، إذن <span dir="ltr">x ∈ ]−∞ ; a − r] ∪ [a + r ; +∞[</span>.

ومع المتراجحة التامة (<span dir="ltr">&lt;</span> أو <span dir="ltr">&gt;</span>) تصبح الأقواس عند <span dir="ltr">a − r</span> و <span dir="ltr">a + r</span> مفتوحة. وإذا كان <span dir="ltr">r</span> سالبًا تمامًا فالمعادلة <span dir="ltr">|x − a| = r</span> **ليس لها حل**، لأن المسافة لا تكون سالبة.

**مثال 3:** حل المعادلة <span dir="ltr">|x − 3| = 5</span>.

- المسافة بين <span dir="ltr">x</span> و <span dir="ltr">3</span> تساوي <span dir="ltr">5</span>، إذن <span dir="ltr">x = 3 − 5 = −2</span> أو <span dir="ltr">x = 3 + 5 = 8</span>.
- مجموعة الحلول: <span dir="ltr">S = {−2 ; 8}</span>. تحقق: <span dir="ltr">|−2 − 3| = 5</span> و <span dir="ltr">|8 − 3| = 5</span>.

**مثال 4:** حل المتراجحة <span dir="ltr">|2x + 1| ≤ 7</span>.

- الطريقة الأولى: <span dir="ltr">−7 ≤ 2x + 1 ≤ 7</span>، نطرح <span dir="ltr">1</span> فنجد <span dir="ltr">−8 ≤ 2x ≤ 6</span>، ثم نقسم على <span dir="ltr">2</span> (عدد موجب فلا يتغير الاتجاه): <span dir="ltr">−4 ≤ x ≤ 3</span>.
- الطريقة الثانية: <span dir="ltr">|2x + 1| = 2 × |x + 0,5|</span>، إذن المتراجحة تكافئ <span dir="ltr">|x − (−0,5)| ≤ 3,5</span>: المركز <span dir="ltr">−0,5</span> ونصف القطر <span dir="ltr">3,5</span>.
- مجموعة الحلول: <span dir="ltr">S = [−4 ; 3]</span>.

**مثال 5:** حل المتراجحة <span dir="ltr">|x + 2| &gt; 3</span>.

- <span dir="ltr">|x − (−2)| &gt; 3</span>: المسافة بين <span dir="ltr">x</span> و <span dir="ltr">−2</span> أكبر تمامًا من <span dir="ltr">3</span>.
- إذن <span dir="ltr">x &lt; −2 − 3 = −5</span> أو <span dir="ltr">x &gt; −2 + 3 = 1</span>.
- مجموعة الحلول: <span dir="ltr">S = ]−∞ ; −5[ ∪ ]1 ; +∞[</span>.

**مثال 6:** حل المعادلة <span dir="ltr">|x − 1| = |x + 3|</span>.

- المسافة بين <span dir="ltr">x</span> و <span dir="ltr">1</span> تساوي المسافة بين <span dir="ltr">x</span> و <span dir="ltr">−3</span>، إذن <span dir="ltr">x</span> هو منتصف العددين: <span dir="ltr">x = (1 + (−3)) ÷ 2 = −1</span>.
- مجموعة الحلول: <span dir="ltr">S = {−1}</span>.

## 4. المركز ونصف القطر

كل مجال مغلق محدود <span dir="ltr">[m ; M]</span> يمكن كتابته بالقيمة المطلقة على الشكل <span dir="ltr">|x − c| ≤ r</span> حيث:

- **المركز** <span dir="ltr">c = (m + M) ÷ 2</span> (منتصف المجال)،
- **نصف القطر** <span dir="ltr">r = (M − m) ÷ 2</span> (نصف طول المجال).

**مثال 7:** اكتب الشرط <span dir="ltr">x ∈ [−1 ; 7]</span> باستعمال القيمة المطلقة.

- <span dir="ltr">c = (−1 + 7) ÷ 2 = 3</span> و <span dir="ltr">r = (7 − (−1)) ÷ 2 = 4</span>.
- إذن <span dir="ltr">x ∈ [−1 ; 7]</span> يكافئ <span dir="ltr">|x − 3| ≤ 4</span>.

وهذه الكتابة هي أساس درس **الحصر والتقريب**: القول إن <span dir="ltr">|x − 2,5| ≤ 0,01</span> يعني أن <span dir="ltr">2,5</span> قيمة مقرّبة للعدد <span dir="ltr">x</span> بتقريب <span dir="ltr">0,01</span>، أي <span dir="ltr">2,49 ≤ x ≤ 2,51</span>.

## 5. أخطاء شائعة وتصحيحها

- **إغلاق القوس عند اللانهاية:** كتابة <span dir="ltr">[2 ; +∞]</span> خطأ؛ الصواب <span dir="ltr">[2 ; +∞[</span>، لأن <span dir="ltr">+∞</span> ليس عددًا.
- **حل <span dir="ltr">|x| ≤ 3</span> بـ <span dir="ltr">x ≤ 3</span> فقط:** هذا ينسى الأعداد السالبة مثل <span dir="ltr">−10</span> التي لا تحقق المتراجحة. الصواب <span dir="ltr">−3 ≤ x ≤ 3</span>.
- **قلب الحالتين:** <span dir="ltr">|x| &gt; 3</span> لا تعني <span dir="ltr">−3 &lt; x &lt; 3</span> (هذه حلول <span dir="ltr">|x| &lt; 3</span>)، بل تعني <span dir="ltr">x &lt; −3</span> أو <span dir="ltr">x &gt; 3</span>: الحلول «خارج» المجال، فنكتبها **اتحاد مجالين**.
- **الخطأ في المركز:** في <span dir="ltr">|x + 2| ≤ 1</span> المركز هو <span dir="ltr">−2</span> وليس <span dir="ltr">2</span>، لأن <span dir="ltr">x + 2 = x − (−2)</span>.
- **حذف القيمة المطلقة دون دراسة الإشارة:** كتابة <span dir="ltr">|√3 − 2| = √3 − 2</span> خطأ لأن هذا العدد سالب؛ الصواب <span dir="ltr">2 − √3</span>.
- **البحث عن حل لـ <span dir="ltr">|x − 4| = −2</span>:** لا حل لها، ونكتب <span dir="ltr">S = ∅</span>.
- **الخلط بين التقاطع والاتحاد:** «و» تعني تقاطعًا (الشرطان معًا)، و«أو» تعني اتحادًا (أحد الشرطين على الأقل).

## 6. تمارين للتدريب مع الحلول المختصرة

1. عيّن <span dir="ltr">I ∩ J</span> و <span dir="ltr">I ∪ J</span> حيث <span dir="ltr">I = ]−∞ ; 4]</span> و <span dir="ltr">J = ]0 ; 9[</span>.
2. حل المتراجحة <span dir="ltr">|3 − x| &lt; 2</span>.
3. حل المتراجحة <span dir="ltr">|x − 4| ≥ 1</span> ومثّل الحلول على مستقيم مدرج.

**الحلول:** (1) <span dir="ltr">I ∩ J = ]0 ; 4]</span> و <span dir="ltr">I ∪ J = ]−∞ ; 9[</span>. (2) <span dir="ltr">|3 − x| = |x − 3|</span>، إذن <span dir="ltr">1 &lt; x &lt; 5</span> أي <span dir="ltr">S = ]1 ; 5[</span>. (3) <span dir="ltr">x ≤ 3</span> أو <span dir="ltr">x ≥ 5</span>، أي <span dir="ltr">S = ]−∞ ; 3] ∪ [5 ; +∞[</span>.

## 7. تدرّب على مواضيع كاملة

بعد مراجعة هذا الملخص، حلّ الفروض والاختبارات التالية دون النظر إلى الحل، ثم قارن عملك بالحل المفصل وسلّم التنقيط:

- [اختبار الفصل الأول: مجموعات الأعداد، المجالات، القيمة المطلقة والمسافة](/ar/1as/math/exam-t1-1)
- [اختبار الفصل الأول (النموذج 2): القيمة المطلقة ومتراجحة](/ar/1as/math/exam-t1-2)
- [اختبار الفصل الأول (النموذج 3): متراجحات بالقيمة المطلقة](/ar/1as/math/exam-t1-3)
- [فرض الفصل الأول: تقاطع المجالات والقيمة المطلقة](/ar/1as/math/test-t1-1)
- [فرض الفصل الأول (النموذج 2): تقاطع واتحاد مجالين ومعادلة بالقيمة المطلقة](/ar/1as/math/test-t1-2)
- [فرض الفصل الأول (النموذج 3): المجالات والحصر والتقريب](/ar/1as/math/test-t1-3)

ولتنظيم مراجعتك قبل الاختبار الفصلي، استعن بـ [خطة مراجعة للاختبارات الفصلية في أسبوعين](/ar/advice/khotat-muraja3a-ikhtibarat).
