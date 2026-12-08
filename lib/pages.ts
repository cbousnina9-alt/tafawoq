// نصوص الصفحات الثابتة — راجعها وعدّلها حسب معلوماتكم الحقيقية قبل الإطلاق
import { site, type Locale } from './site';

type Page = { title: string; description: string; html: string };
const n = site.name;
const email = site.contactEmail;

export const pages: Record<string, Record<Locale, Page>> = {
  about: {
    ar: {
      title: 'من نحن',
      description: `${n.ar} منصة جزائرية مستقلة ومجانية للدعم المدرسي: من نحن، ماذا نقدم، وكيف نُعدّ المواضيع والحلول ونراجعها.`,
      html: `<p><strong>${n.ar}</strong> منصة جزائرية مستقلة ومجانية للدعم المدرسي. فكرتها بسيطة: أن يجد التلميذ وولي أمره، في مكان واحد ومرتب، نماذج فروض واختبارات مكتوبة بوضوح مع حلها المفصل وسلم التنقيط، من القسم التحضيري إلى السنة الثالثة ثانوي، دون تسجيل ودون مقابل.</p>
<p>انطلق المشروع من ملاحظة يعرفها كل ولي: المواضيع المتداولة على الإنترنت كثيرًا ما تكون صورًا غير واضحة، أو بلا حل، أو بحل مختصر لا يشرح شيئًا. لذلك نكتب كل موضوع من جديد في ورقة نظيفة، ونرفقه بحل يشرح الخطوات ويوزّع النقاط كما يفعل الأستاذ عند التصحيح.</p>

<h2>ماذا تجد في ${n.ar}؟</h2>
<ul>
<li><strong>فروض واختبارات فصلية</strong> لكل المواد والمستويات، مرتبة حسب المستوى ثم المادة ثم الفصل، مع الحل المفصل وسلم التنقيط.</li>
<li><strong>مواضيع تجريبية</strong> على نمط شهادة التعليم المتوسط (BEM) وشهادة البكالوريا (BAC): نفس البنية والمدة وتوزيع النقاط، للتدرّب في ظروف قريبة من الامتحان.</li>
<li><strong>مقالات منهجية</strong>: ملخصات دروس مع أمثلة محلولة، طرق الإجابة عن الوضعية الإدماجية والمقالة الفلسفية والتعبير الكتابي، خطط مراجعة، ونصائح للأولياء.</li>
<li><strong>نص الموضوع مكتوبًا على الصفحة</strong> لقراءته مباشرة على الهاتف، مع نسخة PDF للطباعة ونسخة PDF للحل.</li>
</ul>

<h2>كيف نُعدّ المواضيع؟</h2>
<p>كل المواضيع المنشورة <strong>مواضيع مقترحة</strong> يُعدّها فريق ${n.ar}، وليست مواضيع رسمية صادرة عن وزارة التربية الوطنية أو عن الديوان الوطني للامتحانات والمسابقات. نعتمد في إعدادها على:</p>
<ol>
<li><strong>المنهاج الرسمي والتدرّج السنوي</strong> لكل مادة ومستوى، حتى لا يخرج الموضوع عن الدروس المقرّرة في الفصل المعني.</li>
<li><strong>بنية الموضوع المعتادة في المدرسة الجزائرية</strong>: تمارين متدرجة ثم وضعية إدماجية في المتوسط، وأجزاء الامتحان الرسمي في الأقسام النهائية، مع مدة مقترحة لكل موضوع.</li>
<li><strong>حل مفصل وسلم تنقيط</strong>: يُقسَّم كل سؤال إلى خطوات، ولكل خطوة نقاطها، ويُكتب المجموع النهائي (10 نقاط في الابتدائي و20 نقطة في المتوسط والثانوي).</li>
</ol>

<h2>كيف نراجع المحتوى قبل النشر؟</h2>
<ul>
<li>نعيد كل الحسابات والوحدات، ونتأكد من التواريخ والأسماء في مواد التاريخ والجغرافيا والعلوم الإسلامية.</li>
<li>نتحقق آليًا من أن مجموع نقاط كل تمرين يساوي نقاطه في الحل، وأن مجموع الموضوع صحيح.</li>
<li>لا ننقل نصوصًا محمية بحقوق المؤلف: النصوص الأدبية المقتبسة آيات قرآنية أو أشعار قديمة من التراث، وباقي النصوص من تأليفنا.</li>
<li>كل خطأ يُبلَّغ عنه نصحّحه ونحدّث الملف، ونشكر صاحب الملاحظة.</li>
</ul>

<h2>مشاركة الأساتذة والتلاميذ</h2>
<p>يمكن للأستاذ أو التلميذ أن يرسل لنا موضوعًا من إعداده، أو موضوعًا يملك حق مشاركته، من صفحة «أرسل موضوعًا». نعيد كتابته في ورقة مرتبة، ونضيف الحل إن لم يكن موجودًا، ثم ننشره مع ذكر اسم صاحبه إن أراد. إذا وجدت على الموقع محتوى تملك حقوقه ولا ترغب في نشره، راسلنا وسنحذفه في أقرب وقت.</p>

<h2>لماذا توجد إعلانات؟</h2>
<p>يبقى ${n.ar} مجانيًا بالكامل للتلاميذ والأولياء والأساتذة. نعرض عددًا محدودًا من الإعلانات عبر Google AdSense لتغطية تكاليف الاستضافة والإعداد، ونحرص على ألا تعيق قراءة المواضيع. تفاصيل ملفات تعريف الارتباط في <a href="/ar/privacy-policy">سياسة الخصوصية</a>.</p>

<h2>تواصل معنا</h2>
<p>لسؤال، اقتراح، تصحيح خطأ أو طلب حذف، راسلنا على <a href="mailto:${email}">${email}</a> أو من صفحة <a href="/ar/contact">اتصل بنا</a>. نقرأ كل الرسائل ونرد عادة خلال يومين إلى ثلاثة أيام عمل.</p>`,
    },
    fr: { title: 'À propos', description: `Découvrez ${n.fr}.`, html: `<p>${n.fr} est une plateforme algérienne gratuite de soutien scolaire : devoirs et examens avec corrigés détaillés et barème, et sujets types pour préparer le BEM et le BAC, pour tous les niveaux, conformes au programme national.</p><p>Les sujets publiés sont des sujets proposés, rédigés par notre équipe ; ce ne sont pas des sujets officiels du ministère ou de l’ONEC. Les enseignants et élèves peuvent aussi partager leurs sujets ; chaque fichier est vérifié avant publication.</p>` },
    en: { title: 'About us', description: `About ${n.en}.`, html: `<p>${n.en} is a free Algerian study-support platform: tests and exams with full answers and marking schemes, plus practice papers for the BEM and BAC, for every school level, following the national curriculum.</p><p>The papers are proposed papers written by our team; they are not official papers from the Ministry of Education or ONEC. Teachers and students can also share their papers; every file is reviewed before publication.</p>` },
  },
  'privacy-policy': {
    ar: {
      title: 'سياسة الخصوصية',
      description: `كيف يجمع ${n.ar} البيانات ويستعملها، وملفات تعريف الارتباط والإعلانات، وحقوقك في التحكم بها.`,
      html: `<p>آخر تحديث: 8 ديسمبر 2026</p>
<p>نحترم خصوصية زوارنا. توضح هذه الصفحة البيانات التي قد نجمعها عند استعمالك لموقع ${n.ar} (tafawoq.site)، ولماذا نستعملها، وكيف يمكنك التحكم فيها. لا يتطلب الموقع إنشاء حساب، ويمكنك تصفح كل المواضيع وتحميلها دون تقديم أي معلومة شخصية.</p>
<h2>البيانات التي نجمعها</h2>
<ul><li><strong>بيانات التصفح:</strong> مثل نوع الجهاز والمتصفح والصفحات المزارة ومدة الزيارة، عبر أدوات إحصاء مثل Google Analytics، لمعرفة المواضيع المفيدة وتحسين الموقع. هذه البيانات إحصائية ولا تكشف هويتك.</li><li><strong>بيانات تقدمها بنفسك:</strong> عند مراسلتنا بالبريد الإلكتروني أو إرسال موضوع (الاسم إن ذكرته، البريد الإلكتروني، الرسالة والملفات). نستعملها للرد عليك ولمعالجة طلبك فقط، ولا نبيعها ولا نشاركها مع أي طرف. لا ننشر من الموضوع المرسل إلا نصه، ولا نذكر اسمك إلا إذا طلبت ذلك، ولا ننشر بريدك الإلكتروني أبدًا.</li><li><strong>المفضلة:</strong> تُحفظ في متصفحك فقط (التخزين المحلي) ولا تصلنا.</li></ul>
<h2>ملفات تعريف الارتباط (Cookies) والإعلانات</h2>
<p>نستعمل خدمة Google AdSense لعرض الإعلانات التي تساعدنا على إبقاء الموقع مجانيًا.</p>
<ul><li>يستعمل مورّدون خارجيون، ومن بينهم Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى على الإنترنت.</li><li>تتيح ملفات تعريف الارتباط الإعلانية الخاصة بـ Google لها ولشركائها عرض إعلانات لك بناءً على زيارتك لهذا الموقع و/أو لمواقع أخرى.</li><li>يمكنك إيقاف الإعلانات المخصّصة من <a href="https://adssettings.google.com" rel="nofollow noopener">إعدادات الإعلانات في Google</a>، كما يمكنك إيقاف ملفات تعريف الارتباط الخاصة بالمورّدين الآخرين للإعلانات المخصّصة من <a href="https://www.aboutads.info/choices/" rel="nofollow noopener">aboutads.info</a>.</li><li>قد تُعرض الإعلانات أيضًا عن طريق مورّدين وشبكات إعلانية خارجية معتمدة لدى Google. قائمتهم ومواقعهم متوفرة في صفحة <a href="https://support.google.com/admanager/answer/94149" rel="nofollow noopener">شركاء الإعلانات المعتمدين لدى Google</a>، ويمكنك إيقاف الإعلانات المخصّصة لديهم من مواقعهم أو من <a href="https://www.aboutads.info/choices/" rel="nofollow noopener">aboutads.info</a>.</li></ul>
<p>لمعرفة طريقة استعمال Google للبيانات: <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener">كيف تستخدم Google المعلومات من المواقع والتطبيقات التي تستعمل خدماتها</a>.</p>
<h2>الإحصاءات</h2>
<p>نستعمل Google Analytics لمعرفة عدد الزوار والصفحات الأكثر زيارة، دون معرفة هويتك. يمكنك منع ذلك بإضافة <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow noopener">أداة إيقاف Google Analytics</a> إلى متصفحك.</p>
<h2>الموافقة على ملفات تعريف الارتباط</h2>
<p>عندما تكون الإعلانات مفعّلة، يُطلب من الزوار القادمين من المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو سويسرا موافقتهم قبل استعمال ملفات تعريف الارتباط الإعلانية، عبر رسالة موافقة معتمدة من Google، ويمكنهم قبولها أو رفضها أو تغيير اختيارهم لاحقًا. ويمكن لكل زائر حذف ملفات تعريف الارتباط أو منعها في أي وقت من إعدادات متصفحه.</p>
<h2>الأطفال</h2>
<p>الموقع موجّه للتلاميذ وأوليائهم وأساتذتهم. لا نطلب إنشاء حساب ولا نجمع عمدًا بيانات شخصية عن الأطفال. ننصح الأولياء بمرافقة أبنائهم الصغار عند استعمال الإنترنت. إذا أرسل لنا طفل بيانات شخصية دون علم وليّه، يمكن للولي أن يطلب حذفها وسنحذفها فورًا.</p>
<h2>مدة الاحتفاظ بالبيانات وحقوقك</h2>
<p>نحتفظ بالرسائل والمواضيع المرسلة المدة اللازمة لمعالجتها فقط. يمكنك في أي وقت أن تطلب الاطلاع على بياناتك التي أرسلتها إلينا أو تصحيحها أو حذفها، بمراسلتنا على البريد أدناه.</p>
<h2>تعديل هذه السياسة</h2>
<p>قد نحدّث هذه الصفحة عند تغيّر الخدمات التي نستعملها، ونكتب تاريخ آخر تحديث في أعلاها.</p>
<h2>التواصل</h2>
<p>لأي سؤال حول الخصوصية: <a href="mailto:${email}">${email}</a></p>`,
    },
    fr: {
      title: 'Politique de confidentialité',
      description: `Données, cookies et publicités sur ${n.fr}.`,
      html: `<p>Dernière mise à jour : ${new Date().toISOString().slice(0, 10)}</p>
<h2>Données collectées</h2>
<ul><li><strong>Navigation :</strong> type d’appareil, navigateur et pages visitées, via Google Analytics, pour améliorer le site.</li><li><strong>Données que vous envoyez :</strong> nom, e-mail et message lorsque vous nous écrivez ou envoyez un sujet. Nous ne publions jamais votre e-mail.</li><li><strong>Favoris :</strong> stockés uniquement dans votre navigateur.</li></ul>
<h2>Cookies et publicité</h2>
<ul><li>Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites antérieures sur ce site ou sur d’autres sites.</li><li>Les cookies publicitaires de Google permettent à Google et à ses partenaires de diffuser des annonces en fonction de vos visites sur ce site et/ou d’autres sites Internet.</li><li>Vous pouvez désactiver la publicité personnalisée dans les <a href="https://adssettings.google.com" rel="nofollow noopener">paramètres des annonces Google</a>, ou désactiver les cookies des fournisseurs tiers sur <a href="https://www.aboutads.info/choices/" rel="nofollow noopener">aboutads.info</a>.</li><li>Des fournisseurs et réseaux publicitaires tiers certifiés par Google peuvent aussi diffuser des annonces : voir la <a href="https://support.google.com/admanager/answer/94149" rel="nofollow noopener">liste des partenaires publicitaires de Google</a>.</li></ul>
<p>Plus d’informations : <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener">comment Google utilise les données des sites partenaires</a>.</p>
<h2>Consentement</h2>
<p>Les visiteurs de l’Union européenne, du Royaume-Uni et de Suisse voient un message de consentement avant l’utilisation des cookies publicitaires. Vous pouvez aussi bloquer ou supprimer les cookies dans votre navigateur. Pour Google Analytics : <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow noopener">module de désactivation</a>.</p>
<h2>Enfants</h2>
<p>Le site s’adresse aux élèves et à leurs parents. Aucun compte n’est demandé et nous ne collectons pas sciemment de données personnelles d’enfants.</p>
<h2>Contact</h2>
<p><a href="mailto:${email}">${email}</a></p>`,
    },
    en: {
      title: 'Privacy policy',
      description: `Data, cookies and ads on ${n.en}.`,
      html: `<p>Last updated: ${new Date().toISOString().slice(0, 10)}</p>
<h2>Data we collect</h2>
<ul><li><strong>Browsing data:</strong> device type, browser and pages visited, through Google Analytics, to improve the site.</li><li><strong>Data you send us:</strong> name, email and message when you contact us or send a paper. We never publish your email.</li><li><strong>Favorites:</strong> stored only in your browser.</li></ul>
<h2>Cookies and advertising</h2>
<ul><li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li><li>Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</li><li>You may opt out of personalised advertising in <a href="https://adssettings.google.com" rel="nofollow noopener">Google Ads Settings</a>, or opt out of third-party vendors’ cookies at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener">aboutads.info</a>.</li><li>Ads may also be served by third-party vendors and ad networks certified by Google: see <a href="https://support.google.com/admanager/answer/94149" rel="nofollow noopener">Google’s list of certified ad partners</a>.</li></ul>
<p>More information: <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener">how Google uses data from partner sites</a>.</p>
<h2>Consent</h2>
<p>Visitors from the European Union, the United Kingdom and Switzerland see a consent message before advertising cookies are used. You can also block or delete cookies in your browser. For Google Analytics: <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow noopener">opt-out add-on</a>.</p>
<h2>Children</h2>
<p>The site is for pupils and their parents. No account is required and we do not knowingly collect personal data from children.</p>
<h2>Contact</h2>
<p><a href="mailto:${email}">${email}</a></p>`,
    },
  },
  terms: {
    ar: {
      title: 'شروط الاستخدام',
      description: `شروط استخدام موقع ${n.ar}: طبيعة المحتوى، الاستعمال المسموح، حقوق النشر، المواضيع المرسلة وإخلاء المسؤولية.`,
      html: `<p>آخر تحديث: 8 ديسمبر 2026</p>
<p>مرحبًا بك في ${n.ar} (tafawoq.site). باستخدامك للموقع فإنك توافق على الشروط التالية. إذا كنت لا توافق عليها، يرجى عدم استعمال الموقع.</p>
<h2>1. طبيعة الخدمة</h2>
<p>${n.ar} منصة تعليمية مجانية تنشر نماذج فروض واختبارات ومواضيع تجريبية مع حلولها، ومقالات منهجية، للتلاميذ في الجزائر من القسم التحضيري إلى السنة الثالثة ثانوي. لا يتطلب الموقع تسجيلًا ولا دفعًا.</p>
<h2>2. مواضيع مقترحة وليست رسمية</h2>
<p>المواضيع المنشورة مواضيع مقترحة للتدرّب، يُعدّها فريق الموقع وفق المناهج الرسمية، أو يرسلها أساتذة وتلاميذ. ${n.ar} موقع مستقل لا علاقة له بوزارة التربية الوطنية ولا بالديوان الوطني للامتحانات والمسابقات، ولا يدّعي أن مواضيعه ستأتي في أي امتحان.</p>
<h2>3. الاستعمال المسموح</h2>
<ul><li>يمكنك قراءة المواضيع وتحميلها وطباعتها للاستعمال الشخصي والتعليمي، وللأستاذ استعمالها في قسمه.</li><li>لا يجوز إعادة نشر الملفات أو النصوص في مواقع أو صفحات أخرى، أو بيعها، أو حذف اسم الموقع منها، دون إذن مكتوب منا. يمكنك مشاركة رابط الصفحة بحرية.</li><li>لا يجوز استعمال الموقع بطريقة تضرّ به أو بزواره، مثل محاولة اختراقه أو تحميل محتواه آليًا بكميات كبيرة.</li></ul>
<h2>4. الملكية الفكرية</h2>
<p>نصوص المواضيع والحلول والمقالات والتصميم من إعداد ${n.ar}، إلا ما يُذكر خلاف ذلك (مثل المواضيع المرسلة من أصحابها، أو النصوص التراثية والآيات القرآنية). الأسماء والعلامات التجارية المذكورة ملك أصحابها.</p>
<h2>5. المواضيع التي يرسلها الزوار</h2>
<p>عند إرسال موضوع أو ملف، تؤكد أنك صاحبه أو أن لديك حق مشاركته، وتمنحنا إذنًا مجانيًا بنشره على الموقع بعد إعادة كتابته وإضافة الحل. نحتفظ بحق عدم نشر أي ملف لا يناسب الموقع، ونذكر اسمك مع الموضوع فقط إذا طلبت ذلك.</p>
<h2>6. دقة المحتوى وإخلاء المسؤولية</h2>
<p>نراجع المواضيع والحلول قبل نشرها، لكن قد يرد خطأ. المحتوى مقدّم للمساعدة في المراجعة كما هو، ولا يعوّض الدرس والأستاذ والكتاب المدرسي. لا يتحمل الموقع مسؤولية النتائج المدرسية أو أي قرار يُتخذ بناءً على محتواه. إذا وجدت خطأ، راسلنا لنصحّحه.</p>
<h2>7. الروابط والإعلانات الخارجية</h2>
<p>قد يحتوي الموقع على إعلانات عبر Google AdSense وروابط لمواقع أخرى. لا نتحكم في محتوى تلك المواقع ولا نتحمل مسؤوليته. تفاصيل ملفات تعريف الارتباط في <a href="/ar/privacy-policy">سياسة الخصوصية</a>.</p>
<h2>8. طلبات الحذف من أصحاب الحقوق</h2>
<p>إذا وجدت على الموقع محتوى تملك حقوقه ولا ترغب في نشره، راسلنا على <a href="mailto:${email}">${email}</a> مع رابط الصفحة، وسنراجع الطلب ونحذف المحتوى في أقرب وقت.</p>
<h2>9. تعديل الشروط</h2>
<p>قد نعدّل هذه الشروط عند الحاجة، ونكتب تاريخ آخر تحديث في أعلى الصفحة. استمرارك في استعمال الموقع بعد التعديل يعني موافقتك عليه.</p>
<h2>10. التواصل</h2>
<p>لأي سؤال حول هذه الشروط: <a href="mailto:${email}">${email}</a>.</p>`,
    },
    fr: { title: 'Conditions d’utilisation', description: 'Conditions d’utilisation.', html: `<p>Les contenus sont fournis gratuitement pour un usage personnel et éducatif. Toute republication sans autorisation est interdite. Ayants droit : écrivez-nous à <a href="mailto:${email}">${email}</a> pour tout retrait.</p>` },
    en: { title: 'Terms of use', description: 'Terms of use.', html: `<p>Content is provided free for personal and educational use. Republishing without permission is not allowed. Rights holders can request removal at <a href="mailto:${email}">${email}</a>.</p>` },
  },
};

export const faqs: Record<Locale, { q: string; a: string }[]> = {
  ar: [
    { q: 'هل تفوّق موقع رسمي تابع لوزارة التربية؟', a: 'لا. تفوّق منصة مستقلة. المواضيع المنشورة مواضيع مقترحة للتدرّب، مكتوبة وفق المنهاج الرسمي، وليست مواضيع رسمية صادرة عن الوزارة أو الديوان الوطني للامتحانات والمسابقات.' },
    { q: 'هل المواضيع مطابقة لما يُدرَّس في القسم؟', a: 'نُعدّ كل موضوع حسب المنهاج والتدرّج السنوي للمادة والمستوى والفصل، فيغطي الدروس المقرّرة في تلك الفترة. وقد يختلف ترتيب الدروس قليلًا من مؤسسة إلى أخرى، فراجع دائمًا ما درسته فعلًا مع أستاذك.' },
    { q: 'هل التحميل مجاني؟ وهل أحتاج إلى حساب؟', a: 'كل المواضيع والحلول مجانية، ولا تحتاج إلى حساب أو تسجيل. يمكنك القراءة على الصفحة أو تحميل ملف PDF للموضوع وملف PDF للحل.' },
    { q: 'ما الفرق بين الفرض والاختبار والموضوع التجريبي؟', a: 'الفرض تقويم قصير (غالبًا ساعة أو أقل) على جزء من دروس الفصل. الاختبار يأتي في نهاية الفصل ويشمل دروسه كلها، وتكون مدته أطول. الموضوع التجريبي يحاكي امتحان شهادة التعليم المتوسط أو البكالوريا في البنية والمدة وتوزيع النقاط.' },
    { q: 'كيف أجد موضوعًا في مادة معينة؟', a: 'اختر مستواك من الصفحة الرئيسية، ثم المادة، ثم صفِّ المواضيع حسب النوع (فرض، اختبار) والفصل. يمكنك أيضًا استعمال البحث بكتابة المادة والمستوى، مثل: «اختبار رياضيات رابعة متوسط».' },
    { q: 'ما أفضل طريقة لاستعمال المواضيع في المراجعة؟', a: 'اطبع الموضوع أو اقرأه دون النظر إلى الحل، وحلّه في المدة المقترحة كأنك في القسم. بعد ذلك صحّح نفسك بالحل وسلم التنقيط، واكتب أخطاءك في كراس خاص، ثم أعد حل الأسئلة التي أخطأت فيها بعد يومين.' },
    { q: 'هل الحلول المنشورة هي الحلول الوحيدة الصحيحة؟', a: 'الحل المنشور حل نموذجي. في كثير من الأسئلة، خاصة في الرياضيات والتعبير والمقالة، توجد طرق أو صيغ أخرى صحيحة. المهم أن تكون الخطوات سليمة والنتيجة صحيحة ومبرّرة.' },
    { q: 'المعاينة لا تظهر على هاتفي، ماذا أفعل؟', a: 'نص الموضوع مكتوب أيضًا تحت المعاينة في الصفحة نفسها، فيمكنك قراءته مباشرة. وإن أردت ملف PDF، اضغط على «تحميل الموضوع» وسيفتح في تطبيق قراءة الملفات على هاتفك.' },
    { q: 'كيف أطبع الموضوع؟', a: 'اضغط على زر «طباعة» في صفحة الموضوع، أو حمّل ملف PDF واطبعه. الملفات مهيأة للطباعة على ورق A4.' },
    { q: 'هل يمكن للأستاذ استعمال المواضيع في قسمه؟', a: 'نعم، يمكن للأستاذ استعمال المواضيع وطباعتها لتلاميذه مجانًا. نطلب فقط عدم إعادة نشرها في مواقع أو صفحات أخرى دون إذن، ويمكن مشاركة رابط الصفحة بحرية.' },
    { q: 'كيف أشارك موضوعًا أو حلًا؟', a: 'من صفحة «أرسل موضوعًا» أرسل صور الموضوع أو ملف PDF مع المستوى والمادة. نعيد كتابته في ورقة نظيفة ونضيف الحل، ثم ننشره مع ذكر اسمك إن أردت. نقبل فقط المواضيع التي أعددتها بنفسك أو التي تملك حق مشاركتها.' },
    { q: 'وجدت خطأ في أحد الحلول، ماذا أفعل؟', a: 'استعمل زر «الإبلاغ عن مشكلة» في صفحة الموضوع، أو راسلنا من صفحة «اتصل بنا» مع رابط الموضوع ورقم السؤال. نراجع الملاحظة ونصحّح الملف في أقرب وقت.' },
    { q: 'هل تضيفون مواضيع الفصلين الثاني والثالث؟', a: 'نعم. نضيف مواضيع جديدة باستمرار حسب تقدّم السنة الدراسية، فتظهر مواضيع كل فصل قبل فترة فروضه واختباراته.' },
    { q: 'لماذا توجد إعلانات في الموقع؟', a: 'الإعلانات تغطي تكاليف الاستضافة والإعداد وتبقي الموقع مجانيًا للجميع. نحرص على أن تبقى قليلة وألا تعيق قراءة المواضيع.' },
  ],
  fr: [
    { q: 'Le téléchargement est-il gratuit ?', a: 'Oui, tous les fichiers sont gratuits, sans inscription.' },
    { q: 'Comment partager un sujet ?', a: 'Via la page « Partager un sujet ». Nous le vérifions puis le publions.' },
  ],
  en: [
    { q: 'Are downloads free?', a: 'Yes, every file is free and no account is needed.' },
    { q: 'How can I share a paper?', a: 'Use the “Share a paper” page. We review it and publish it.' },
  ],
};
