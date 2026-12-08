import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import StaticPage from '@/components/StaticPage';
import { t } from '@/lib/i18n';
import { alternates, site, type Locale } from '@/lib/site';

type P = { params: Promise<{ locale: Locale }> };
const lead = { ar: 'لسؤال، اقتراح، تصحيح خطأ أو طلب حذف محتوى، راسلنا على البريد أو من النموذج أسفله.', fr: 'Une question, une suggestion ou une demande de retrait ? Écrivez-nous.', en: 'Questions, suggestions or removal requests — write to us.' };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  return { title: t(locale).contact, description: lead[locale], alternates: alternates(locale, '/contact') };
}

export default async function Page({ params }: P) {
  const { locale } = await params;
  return (
    <StaticPage locale={locale} path="/contact" title={t(locale).contact} lead={lead[locale]}>
      {locale === 'ar' ? (
        <>
          <p><strong>البريد الإلكتروني:</strong> <a href={`mailto:${site.contactEmail}`} dir="ltr">{site.contactEmail}</a></p>
          <p>نحن فريق صغير في الجزائر، نقرأ كل الرسائل ونرد عادة خلال يومين إلى ثلاثة أيام عمل. يمكنك مراسلتنا من أجل:</p>
          <ul>
            <li><strong>تصحيح خطأ</strong> في موضوع أو حل: اذكر رابط الصفحة ورقم التمرين والسؤال، وما تراه صحيحًا.</li>
            <li><strong>طلب موضوع</strong> غير موجود: اذكر المستوى والمادة والفصل، ونحاول إضافته في أقرب وقت.</li>
            <li><strong>مشاركة موضوع</strong> من إعدادك: استعمل صفحة <a href={`/${locale}/upload`}>أرسل موضوعًا</a>.</li>
            <li><strong>طلب حذف محتوى</strong> تملك حقوقه: أرسل رابط الصفحة وما يثبت ملكيتك، ونحذفه بعد المراجعة.</li>
            <li><strong>اقتراح أو تعاون</strong>: أساتذة، جمعيات أولياء أو مؤسسات تعليمية.</li>
          </ul>
          <p>يمكنك أيضًا كتابة رسالتك هنا، وسيفتح تطبيق البريد في جهازك لإرسالها:</p>
        </>
      ) : (
        <p>E-mail: <a href={`mailto:${site.contactEmail}`} dir="ltr">{site.contactEmail}</a></p>
      )}
      <ContactForm locale={locale} />
    </StaticPage>
  );
}
