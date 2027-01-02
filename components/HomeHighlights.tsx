'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  SearchCheck,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';
import { DOHA_SKYLINE_IMAGE } from './homeImages';

const MAPS_URL = 'https://maps.google.com/?q=25.279182,51.551842';
const WHATSAPP_URL =
  'https://wa.me/97450452725?text=' +
  encodeURIComponent('Hello, I have an enquiry for STE Audit.');

/** "How we work" process strip — placed after the hero. */
export function HowWeWork() {
  const { locale, isRTL } = useLocale();
  const reduceMotion = useReducedMotion();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  const steps = [
    {
      icon: Compass,
      title: t('Understand', 'نفهم'),
      body: t(
        'We start with your business, your deadlines and your risks — not a generic checklist.',
        'نبدأ من طبيعة عملك ومواعيدك ومخاطرك — لا من قائمة جاهزة.'
      ),
    },
    {
      icon: ClipboardCheck,
      title: t('Plan', 'نخطط'),
      body: t(
        'A clear scope, timeline and fee agreed up front, led by a partner you can reach.',
        'نطاق وجدول زمني وأتعاب واضحة تُتفق عليها مسبقاً، بقيادة شريك يمكنك الوصول إليه.'
      ),
    },
    {
      icon: SearchCheck,
      title: t('Deliver', 'ننفذ'),
      body: t(
        'Rigorous audit and advisory work, with practical recommendations — not just findings.',
        'عمل تدقيق واستشارات دقيق، مع توصيات عملية — لا مجرد ملاحظات.'
      ),
    },
    {
      icon: Rocket,
      title: t('Support growth', 'ندعم النمو'),
      body: t(
        'Ongoing accounting, tax and advisory support as your business scales in Qatar and beyond.',
        'دعم مستمر في المحاسبة والضرائب والاستشارات مع توسع عملك في قطر وخارجها.'
      ),
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20" dir={isRTL ? 'rtl' : 'ltr'} aria-labelledby="how-we-work-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-secondary">
            {t('How we work', 'كيف نعمل')}
          </p>
          <h2 id="how-we-work-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            {t('A clear path from first call to confident compliance', 'مسار واضح من أول مكالمة إلى امتثال واثق')}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {t(
              'Switching auditors or starting a new venture in Qatar should feel straightforward. Here is what working with STE looks like.',
              'الانتقال إلى مدقق جديد أو تأسيس مشروع في قطر يجب أن يكون بسيطاً. إليك كيف يبدو العمل مع STE.'
            )}
          </p>
        </div>

        <ol className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute inset-x-8 top-7 hidden border-t-2 border-dashed border-brand-secondary/20 lg:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-slate-200/80 bg-site-bg p-6 transition hover:-translate-y-1 hover:border-brand-secondary/30 hover:shadow-xl hover:shadow-brand-secondary/10"
            >
              <div className="flex items-center justify-between">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-secondary to-brand-accent text-white shadow-md shadow-brand-secondary/25">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-4xl font-extrabold text-brand-primary/10" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-primary">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Final conversion CTA over the Doha skyline — placed at the end of the homepage. */
export function FinalCta() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  return (
    <section className="relative overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'} aria-labelledby="final-cta-heading">
      <Image
        src={DOHA_SKYLINE_IMAGE}
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-dark/92 via-brand-primary-dark/78 to-brand-primary-dark/45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-accent-alt">
            {t('Start the conversation', 'ابدأ المحادثة')}
          </p>
          <h2 id="final-cta-heading" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight !text-white sm:text-4xl lg:text-5xl">
            {t('Ready for an auditor who helps you grow — not just comply?', 'جاهز لمدقق يساعدك على النمو — لا على الامتثال فقط؟')}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">
            {t(
              'Visit us at our new Corniche Road office, call, or message us on WhatsApp. Tell us where your business is headed — we will show you how STE can help you get there with confidence.',
              'تفضل بزيارتنا في مكتبنا الجديد على طريق الكورنيش، أو اتصل بنا، أو راسلنا عبر واتساب. أخبرنا إلى أين يتجه عملك — وسنوضح لك كيف تساعدك STE على الوصول بثقة.'
            )}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-secondary to-brand-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/30 transition hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-alt focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary-dark"
            >
              {t('Book a consultation', 'احجز استشارة')}
              <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 ${isRTL ? 'rotate-180' : ''}`} aria-hidden="true" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary-dark"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t('WhatsApp us', 'راسلنا واتساب')}
            </a>
          </div>

          <ul className="mt-10 grid gap-3 text-sm font-medium text-slate-100 sm:grid-cols-2">
            <li>
              <a href="tel:+97450008194" className="inline-flex items-center gap-2.5 transition hover:text-brand-accent-alt">
                <Phone className="h-4 w-4 text-brand-accent-alt" aria-hidden="true" />
                <span dir="ltr">+974 5000 8194</span>
                <span className="text-slate-300">· {t('Partner – Audit & Assurance', 'شريك – التدقيق والتأكيد')}</span>
              </a>
            </li>
            <li>
              <a href="tel:+97450452725" className="inline-flex items-center gap-2.5 transition hover:text-brand-accent-alt">
                <Phone className="h-4 w-4 text-brand-accent-alt" aria-hidden="true" />
                <span dir="ltr">+974 5045 2725</span>
                <span className="text-slate-300">· {t('Operations Manager', 'مدير العمليات')}</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@steaudit.com" className="inline-flex items-center gap-2.5 transition hover:text-brand-accent-alt">
                <Mail className="h-4 w-4 text-brand-accent-alt" aria-hidden="true" />
                info@steaudit.com
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition hover:text-brand-accent-alt">
                <MapPin className="h-4 w-4 shrink-0 text-brand-accent-alt" aria-hidden="true" />
                {t('Global Business Center, Corniche Road, 2nd Floor, Office 1, Doha', 'مركز الأعمال العالمي، طريق الكورنيش، الطابق الثاني، مكتب 1، الدوحة')}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
