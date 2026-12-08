import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdSlot from '@/components/AdSlot';
import FilterableList from '@/components/FilterableList';
import { toRows } from '@/components/ResourceList';
import { Breadcrumbs, JsonLd } from '@/components/Seo';
import SubjectIcon from '@/components/SubjectIcon';
import { ArrowIcon, CapIcon } from '@/components/Icons';
import { categories, levelById, levels, stages, subjects, trimesters, types } from '@/lib/catalog';
import { articles, articlesOf, renderedOf, resourcesOf, type Resource } from '@/lib/content';
import { subjectGuideFor } from '@/lib/guides';
import { t } from '@/lib/i18n';
import { subjectSeo } from '@/lib/seo';
import { abs, alternates, builtLocales, site, type Locale, robotsFor } from '@/lib/site';

type P = { params: Promise<{ locale: Locale; section: string; sub: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  const subjectPages = builtLocales.flatMap((locale) => levels.flatMap((lv) => lv.subjects.filter((sub) => resourcesOf(lv.id, sub).length > 0).map((sub) => ({ locale, section: lv.id, sub }))));
  const articlePages = articles().filter((a) => builtLocales.includes(a.lang)).map((a) => ({ locale: a.lang, section: a.category, sub: a.slug }));
  return [...subjectPages, ...articlePages];
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, section, sub } = await params;
  const lv = levelById(section);
  if (lv) {
    const s = subjectSeo(locale, lv, sub);
    const has = resourcesOf(lv.id, sub).length > 0;
    return { title: s.title, description: s.description, alternates: alternates(locale, `/${section}/${sub}`), robots: robotsFor(locale, Boolean(has)) };
  }
  const a = articles().find((x) => x.category === section && x.slug === sub && x.lang === locale);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: alternates(locale, `/${section}/${sub}`, [a.lang]),
    robots: { index: true, follow: true },
    openGraph: { type: 'article', title: a.title, description: a.description, publishedTime: a.date, modifiedTime: a.updated || a.date , siteName: 'تفوّق', images: [{ url: '/og-tafawoq.png', width: 1200, height: 630 }] },
  };
}

export default async function SubPage({ params }: P) {
  const { locale, section, sub } = await params;
  const d = t(locale);
  const home = { name: d.home, href: `/${locale}` };
  const lv = levelById(section);

  // ---------- صفحة المادة ----------
  if (lv) {
    if (!lv.subjects.includes(sub)) notFound();
    const s = subjectSeo(locale, lv, sub);
    const list = resourcesOf(lv.id, sub);
    const rows = toRows(locale, list);
    const url = `/${locale}/${lv.id}/${sub}`;
    // نص الصفحة: ملخص من بيانات المواضيع الفعلية + محاورها + دليل مكتوب للمادة في هذه المرحلة
    const guide = locale === 'ar' ? subjectGuideFor(lv, sub) : undefined;
    const topics = locale === 'ar' ? pickTopics(list.flatMap((r) => renderedOf(r)?.meta.topics ?? []), 14) : [];
    const pair = lv.examFor ? levelById(lv.examFor) : lv.exam ? levels.find((x) => x.examFor === lv.id) : undefined;
    const L = (ar: string, fr: string, en: string) => ({ ar, fr, en })[locale];
    const subName = subjects[sub].name[locale];
    const labels = {
      all: d.all,
      type: L('نوع الموضوع', 'Type', 'Type'),
      term: L('الفصل الدراسي', 'Trimestre', 'Term'),
      withSolution: d.withSolution,
      sample: d.sample,
      terms: { 1: trimesters[1][locale], 2: trimesters[2][locale], 3: trimesters[3][locale] },
      types: Object.fromEntries(Object.entries(types).map(([k, v]) => [k, v.many[locale]])),
      filterTitle: L('تصفية المواضيع', 'Filtrer', 'Filter'),
      allTerms: L('جميع الفصول', 'Tous', 'All terms'),
      solOnly: L('مواضيع مع الحل فقط', 'Avec corrigé seulement', 'With answers only'),
      reset: L('إعادة ضبط', 'Réinitialiser', 'Reset'),
      available: L('المواضيع المتاحة', 'Sujets disponibles', 'Available papers'),
      searchPh: L(`ابحث داخل مواضيع ${subName}...`, `Chercher dans ${subName}...`, `Search ${subName} papers...`),
      sortNew: L('الأحدث أولًا', 'Plus récents', 'Newest first'),
      sortOld: L('الأقدم أولًا', 'Plus anciens', 'Oldest first'),
      sortTerm: L('حسب الفصل', 'Par trimestre', 'By term'),
      preview: L('معاينة الموضوع', 'Voir le sujet', 'Preview'),
      download: L('تحميل PDF', 'Télécharger PDF', 'Download PDF'),
      showSolution: L('عرض الحل', 'Voir le corrigé', 'Answers'),
      model: L('النموذج', 'Modèle', 'Model'),
      prev: L('السابق', 'Précédent', 'Previous'),
      next: L('التالي', 'Suivant', 'Next'),
      none: L('لا توجد مواضيع مطابقة لهذا الاختيار.', 'Aucun sujet ne correspond.', 'No matching papers.'),
      save: L('حفظ في المفضلة', 'Ajouter aux favoris', 'Save'),
    };
    const hero = sub === 'math' ? '/img/home/subj-math.webp' : '/img/home/hero.webp';
    const asideNode = (
      <>
        {pair && pair.subjects.includes(sub) && resourcesOf(pair.id, sub).length > 0 && (
          <Link className="promo-card" href={`/${locale}/${pair.id}/${sub}`}>
            <b>{lv.examFor ? L(`تستعد ل${pair.name.ar}؟`, `Tu prépares le ${pair.short.fr} ?`, `Preparing for the ${pair.short.en}?`) : L(`راجع ${subName} للسنة النهائية`, 'Révise l’année finale', 'Review the final year')}</b>
            <span>{L(`اكتشف جميع مواضيع ${subName} ل${pair.name.ar} مع الحلول النموذجية.`, `Tous les sujets de ${subName} avec corrigés.`, `All ${subName} papers with answers.`)}</span>
            <span className="promo-btn">{L('مواضيع', 'Sujets', 'Papers')} {pair.short[locale]} <ArrowIcon /></span>
          </Link>
        )}
        <Link className="share-card" href={`/${locale}/upload`}>
          <b>{L(`جاءك فرض في ${subName}؟`, 'Tu as eu un devoir ?', 'Had a test at school?')}</b>
          <span>{L('صوّره وأرسله لنا، ننشره مع الحل ونذكر اسمك ليستفيد منه زملاؤك في كل الولايات.', 'Envoie-le-nous : nous le publions avec le corrigé.', 'Send it to us: we publish it with answers.')}</span>
          <span className="share-btn">{L('أرسل موضوعًا', 'Envoyer un sujet', 'Send a paper')}</span>
        </Link>
        <AdSlot pos="sidebar" format="rectangle" />
      </>
    );
    return (
      <>
        <section className="sp-hero">
          <div className="wrap sp-hero-in">
            <div className="sp-hero-copy">
              <Breadcrumbs items={[home, { name: stages[lv.stage].name[locale], href: `/${locale}/${lv.stage}` }, { name: lv.name[locale], href: `/${locale}/${lv.id}` }, { name: subName, href: url }]} />
              <Link className="lv-pill" href={`/${locale}/${lv.id}`}><CapIcon /> {lv.name[locale]}</Link>
              <h1>{L(`فروض واختبارات ${subName}`, `Devoirs et examens de ${subName}`, `${subName} tests and exams`)}<span className="h1-lv"> — {lv.name[locale]}</span></h1>
              <p>{L('راجع، تدرّب، وتحقّق من الحل خطوة بخطوة', 'Révise, entraîne-toi et vérifie le corrigé pas à pas', 'Review, practise and check the answers step by step')} · {rows.length} {L('موضوع', 'sujets', 'papers')}</p>
            </div>
            <div className="sp-hero-art"><img src={hero} alt="" width={1096} height={504} fetchPriority="high" /></div>
          </div>
          <div className="wrap">
            <nav className="subj-tabs" aria-label={d.otherSubjects}>
              {lv.subjects.filter((x) => resourcesOf(lv.id, x).length > 0).map((x) => (
                <Link key={x} href={`/${locale}/${lv.id}/${x}`} aria-current={x === sub ? 'page' : undefined}>
                  <SubjectIcon subject={x} size={34} />
                  <span>{subjects[x].name[locale]}</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
        <div className="wrap sp-wrap">
          {rows.length ? (
            <FilterableList rows={rows} labels={labels} aside={asideNode} />
          ) : (
            <div className="empty-state">
              <p>{d.noFiles}</p>
              <Link className="btn btn-primary" href={`/${locale}/upload`}>{d.sendFile}</Link>
            </div>
          )}
          <div className="tip-banner">
            <span className="bulb" aria-hidden>💡</span>
            <b>{L('نصيحة للمراجعة', 'Conseil', 'Study tip')}</b>
            <span>{L('حاول حلّ الموضوع بنفسك قبل الاطلاع على التصحيح، ثم قيّم إجابتك بسلم التنقيط.', 'Essaie de résoudre le sujet seul avant de consulter le corrigé.', 'Try the paper on your own before checking the answers.')}</span>
          </div>
          <AdSlot pos="inContent" />
          {locale === 'ar' && rows.length > 0 && (
            <section className="seo-text subject-guide" style={{ marginTop: 24 }}>
              <h2>{lv.exam ? `مواضيع ${subjects[sub].name.ar} ${withL(lv.name.ar)}: ماذا تجد في هذه الصفحة؟` : `${subjects[sub].name.ar} في ${lv.name.ar}: ماذا تجد في هذه الصفحة؟`}</h2>
              <p>{summaryAr(list, lv.exam ? `في مادة ${subjects[sub].name.ar} على نمط ${lv.name.ar}` : `في مادة ${subjects[sub].name.ar} ${withL(lv.name.ar)}`)}</p>
              {topics.length > 0 && (
                <>
                  <h3>المحاور التي تغطيها هذه المواضيع</h3>
                  <ul className="topic-list">
                    {topics.map((x) => <li key={x} dir={/[\u0600-\u06FF]/.test(x) ? 'rtl' : 'ltr'}>{x}</li>)}
                  </ul>
                </>
              )}
              {guide && (
                <>
                  <h3>{lv.exam ? `كيف تستعد لمادة ${subjects[sub].name.ar} في ${lv.name.ar}؟` : `كيف تراجع ${subjects[sub].name.ar} في هذه المرحلة؟`}</h3>
                  <p>{guide}</p>
                </>
              )}
            </section>
          )}
        </div>
        {list.length > 0 && (
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: s.h1,
              description: s.description,
              url: abs(url),
              inLanguage: locale,
              mainEntity: { '@type': 'ItemList', numberOfItems: rows.length, itemListElement: rows.slice(0, 50).map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(r.href), name: r.title })) },
            }}
          />
        )}
      </>
    );
  }

  // ---------- صفحة المقال ----------
  const c = categories[section];
  const a = articles().find((x) => x.category === section && x.slug === sub && x.lang === locale);
  if (!c || !a) notFound();
  const more = articlesOf(locale).filter((x) => x.slug !== a.slug).slice(0, 5);
  const url = `/${locale}/${section}/${sub}`;
  const fmt = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-DZ' : locale, { dateStyle: 'long' });
  return (
    <>
      <section className="board">
        <div className="wrap page-head">
          <Breadcrumbs items={[home, { name: d.library, href: `/${locale}/library` }, { name: c.name[locale], href: `/${locale}/${section}` }, { name: a.title, href: url }]} />
          <h1>{a.title}</h1>
          <p>
            <time dateTime={a.date}>{fmt.format(new Date(a.date))}</time> — {a.readingMinutes} {locale === 'ar' ? 'دقائق قراءة' : 'min'}
          </p>
        </div>
      </section>
      <div className="wrap layout">
        <article className="sheet">
          <div className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
          <AdSlot pos="inContent" />
        </article>
        <aside>
          <AdSlot pos="sidebar" format="rectangle" />
          {more.length > 0 && (
            <div className="sheet">
              <h3>{d.articles}</h3>
              <ul className="link-list">
                {more.map((m) => (
                  <li key={m.slug}><Link href={`/${locale}/${m.category}/${m.slug}`}>{m.title}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          dateModified: a.updated || a.date,
          inLanguage: locale,
          mainEntityOfPage: abs(url),
          author: { '@type': 'Organization', name: site.name[locale], url: site.url },
          publisher: { '@type': 'Organization', name: site.name[locale], logo: { '@type': 'ImageObject', url: abs('/icon-512.png') } },
        }}
      />
    </>
  );
}

// ---------- ملخص صفحة المادة بالعربية (من بيانات المواضيع) ----------
/** «ل» + الاسم: السنة → للسنة، شهادة → لشهادة */
function withL(name: string) {
  return name.startsWith('ال') ? `لل${name.slice(2)}` : `ل${name}`;
}
type Forms = [string, string, string, string]; // 1، 2، من 3 إلى 10، 11 فأكثر
const typeForms: Record<string, Forms> = {
  test: ['فرض واحد', 'فرضان', 'فروض', 'فرضًا'],
  exam: ['اختبار واحد', 'اختباران', 'اختبارات', 'اختبارًا'],
  mock: ['موضوع تجريبي واحد', 'موضوعان تجريبيان', 'مواضيع تجريبية', 'موضوعًا تجريبيًا'],
  exercises: ['سلسلة تمارين واحدة', 'سلسلتا تمارين', 'سلاسل تمارين', 'سلسلة تمارين'],
  summary: ['ملخص واحد', 'ملخصان', 'ملخصات', 'ملخصًا'],
  lesson: ['درس واحد', 'درسان', 'دروس', 'درسًا'],
  official: ['موضوع رسمي واحد', 'موضوعان رسميان', 'مواضيع رسمية', 'موضوعًا رسميًا'],
};
const nAr = (n: number, f: Forms) => (n === 1 ? f[0] : n === 2 ? f[1] : n <= 10 ? `${n} ${f[2]}` : `${n} ${f[3]}`);
const ordinals = { 1: 'الأول', 2: 'الثاني', 3: 'الثالث' } as const;

function summaryAr(list: Resource[], scope: string) {
  const total = nAr(list.length, ['موضوعًا واحدًا', 'موضوعين', 'مواضيع', 'موضوعًا']);
  const parts = Object.keys(typeForms)
    .map((k) => [k, list.filter((r) => r.type === k).length] as const)
    .filter(([, n]) => n > 0)
    .map(([k, n]) => nAr(n, typeForms[k]));
  const kinds = parts.length > 1 ? `: ${parts.join(' و')}` : '';
  const terms = [...new Set(list.map((r) => r.trimester).filter((x): x is 1 | 2 | 3 => Boolean(x)))].sort();
  const when = terms.length === 3 ? ' (الفصول الثلاثة)' : terms.length === 2 ? ` (الفصلان ${ordinals[terms[0]]} و${ordinals[terms[1]]})` : terms.length === 1 ? ` (الفصل ${ordinals[terms[0]]})` : '';
  const graded = list.some((r) => ['test', 'exam', 'mock', 'official'].includes(r.type));
  const what = graded ? 'بالحل المفصل وسلم التنقيط' : 'بالحل المفصل';
  const sol = list.filter((r) => r.solution).length;
  const solTxt = sol === list.length ? `كلها مرفقة ${what}.` : `منها ${nAr(sol, ['موضوع واحد', 'موضوعان', 'مواضيع', 'موضوعًا'])} مرفقة ${what}.`;
  return `تضم هذه الصفحة ${total} ${scope}${when}${kinds}. ${solTxt} يمكنك قراءة كل موضوع على الصفحة مباشرة، وإظهار الحل بعد المحاولة، أو تحميله مجانًا بصيغة PDF للطباعة. واستعمل خانة التصفية أعلاه لاختيار الفصل أو نوع الموضوع.`;
}

/** محاور متنوعة: نحذف الوضعيات والمحاور التي تكرر محورًا سبقها (نفس الكلمات تقريبًا) */
const STOP = new Set(['في', 'من', 'على', 'إلى', 'مع', 'عن', 'و', 'the', 'a', 'an', 'and', 'of', 'to', 'de', 'du', 'des', 'la', 'le', 'les', 'et', 'à', 'en', 'un', 'une']);
function words(x: string) {
  return new Set(
    x.toLowerCase().split(/[\s:،,؛;()«»"'\/–—-]+/)
      .map((w) => w.replace(/^و(?=ال)/, '').replace(/^ال/, ''))
      .filter((w) => w.length > 1 && !STOP.has(w)),
  );
}
function pickTopics(all: string[], max: number) {
  const out: { t: string; w: Set<string> }[] = [];
  for (const t of all) {
    if (/^(ال)?وضعية/.test(t) || out.some((o) => o.t === t)) continue;
    const w = words(t);
    if (!w.size) continue;
    const dup = out.some((o) => {
      let common = 0;
      w.forEach((x) => { if (o.w.has(x)) common++; });
      return common / Math.min(w.size, o.w.size) >= 0.6;
    });
    if (!dup) out.push({ t, w });
    if (out.length >= max) break;
  }
  return out.map((o) => o.t);
}
