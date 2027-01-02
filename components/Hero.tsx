'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Building2, Globe2, Languages, MapPin, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';
import { HERO_TEAM_IMAGE } from './homeImages';

const WHATSAPP_URL =
  'https://wa.me/97450008194?text=' +
  encodeURIComponent('Hello, I would like to book a consultation with STE Audit.');
const MAPS_URL = 'https://maps.google.com/?q=25.279182,51.551842';

export default function Hero() {
  const { locale, isRTL } = useLocale();
  const reduceMotion = useReducedMotion();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
  const fade = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay },
  });

  const trustItems = [
    { icon: Globe2, label: t('PrimeGlobal member firm', 'شركة عضو في PrimeGlobal') },
    { icon: Building2, label: t('Partner-led engagements', 'مهام بقيادة الشركاء') },
    { icon: Languages, label: t('English & Arabic service', 'خدمة بالعربية والإنجليزية') },
    { icon: MapPin, label: t('Corniche Road, Doha', 'طريق الكورنيش، الدوحة') },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-brand-primary-dark" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 start-1/4 h-96 w-96 rounded-full bg-brand-secondary/25 blur-3xl" />
        <div className="absolute bottom-0 end-0 h-80 w-80 rounded-full bg-brand-accent/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.p
              {...fade(0.05)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent-alt"
            >
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t('Salem Taleb Efaifa · Auditing & Consulting', 'سالم طالب عفيفة · للتدقيق والاستشارات')}
            </motion.p>

            <motion.h1
              {...fade(0.15)}
              className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl"
            >
              {t('Audit & advisory that gives Qatar businesses ', 'تدقيق واستشارات تمنح شركات قطر ')}
              <span className="bg-gradient-to-r from-brand-accent-alt to-brand-accent bg-clip-text text-transparent">
                {t('clarity to grow', 'وضوحاً للنمو')}
              </span>
              .
            </motion.h1>

            <motion.p {...fade(0.25)} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              {t(
                'From external audit and tax compliance to accounting, payroll and business advisory — partner-led expertise in Doha, backed by the global reach of PrimeGlobal, so you can make confident decisions and stay ahead of every deadline.',
                'من التدقيق الخارجي والامتثال الضريبي إلى المحاسبة والرواتب واستشارات الأعمال — خبرة بقيادة الشركاء في الدوحة، مدعومة بالانتشار العالمي لشبكة PrimeGlobal، لتتخذ قرارات واثقة وتبقى دائماً قبل المواعيد النهائية.'
              )}
            </motion.p>

            <motion.div {...fade(0.35)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-secondary to-brand-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-secondary/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-alt focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary-dark"
              >
                {t('Book a consultation', 'احجز استشارة')}
                <ArrowRight
                  className={`h-5 w-5 transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`}
                  aria-hidden="true"
                />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary-dark"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                {t('Chat on WhatsApp', 'تحدث عبر واتساب')}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-2 py-3.5 text-base font-semibold text-slate-200 underline decoration-brand-accent/60 decoration-2 underline-offset-8 transition hover:text-white"
              >
                {t('Explore our services', 'استكشف خدماتنا')}
              </a>
            </motion.div>

            <motion.ul
              {...fade(0.45)}
              className="mt-9 grid max-w-xl grid-cols-1 gap-x-6 gap-y-3 border-t border-white/10 pt-7 min-[480px]:grid-cols-2"
            >
              {trustItems.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-accent-alt ring-1 ring-white/10">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="relative mb-6 lg:mb-0"
          >
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-secondary/40 via-transparent to-brand-accent/40 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/20">
              <Image
                src={HERO_TEAM_IMAGE}
                alt={t(
                  'STE audit and advisory professionals reviewing financial reports in a Doha office overlooking the Corniche skyline',
                  'خبراء التدقيق والاستشارات في STE يراجعون التقارير المالية في مكتب بالدوحة يطل على أفق الكورنيش'
                )}
                width={1400}
                height={787}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="h-auto w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/50 via-transparent to-transparent" aria-hidden="true" />
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute -bottom-6 start-4 flex max-w-[calc(100%-2rem)] items-center gap-3.5 rounded-2xl bg-white/95 p-4 shadow-2xl shadow-black/30 backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:start-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-secondary to-brand-accent text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-brand-secondary">
                  {t('Now open — new office', 'افتتحنا — مكتبنا الجديد')}
                </span>
                <span className="mt-0.5 block text-sm font-semibold leading-snug text-brand-primary">
                  {t('Global Business Center, Corniche Road, Doha', 'مركز الأعمال العالمي، طريق الكورنيش، الدوحة')}
                  <span className="font-medium text-slate-500"> · {t('Get directions', 'احصل على الاتجاهات')}</span>
                </span>
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
