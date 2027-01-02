'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';

export default function Performance() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  return (
    <section className="relative w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute w-[500px] h-[500px] -top-48 -end-24 rounded-full bg-brand-secondary/20 blur-3xl" />
        <div className="absolute w-[500px] h-[500px] -bottom-48 -start-24 rounded-full bg-brand-accent/20 blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              {t('Performance Through ', 'الأداء من خلال ')}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-accent-alt to-blue-300">
                {t('Excellence', 'التميز')}
              </span>
            </h2>

            <div className="space-y-4">
              <p className="text-slate-300 leading-relaxed text-lg">
                {t(
                  'Salem Taleb Efaifa Auditing and Consultancy is part of a leading global alliance of expert firms providing high-quality professional services and advice. With a rapidly growing global presence of accountancy and advisory firms worldwide, our cross-border offering supports businesses of all sizes and ambitions.',
                  'تعد شركة سالم طالب عفيفة للتدقيق والاستشارات جزءاً من أحد أبرز التحالفات العالمية التي تضم نخبة من الخبراء لتقديم خدمات مهنية واستشارات عالية الجودة. ومع حضور عالمي متنامٍ يضم شركات محاسبة وقانون في مختلف الدول، تسهل خدماتنا عبر الحدود عمليات الشركات على اختلاف أحجامها وطموحاتها.'
                )}
              </p>
              <p className="text-slate-300 leading-relaxed text-lg">
                {t(
                  'Supporting firm growth and development, we offer clients fast and effective access to quality-assured accounting and advisory professionals across the globe.',
                  'ندعم نمو وتطور الشركات، فنحن نوفر للعملاء وصولاً سريعاً وفعالاً إلى خبراء محاسبة واستشارات معتمدين حول العالم.'
                )}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              {[
                { number: '15+', label: t('Years Experience', 'سنوات خبرة') },
                { number: '500+', label: t('Clients Served', 'عملاء تم خدمتهم') },
                { number: '98%', label: t('Client Satisfaction', 'رضا العملاء') },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-start">
                  <div className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-brand-accent-alt to-blue-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-300 mt-1.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-secondary to-brand-accent rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" aria-hidden="true" />
            <div className="relative h-[380px] md:h-[520px] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
              <Image
                src="https://ik.imagekit.io/ri5cvrkrr/istockphoto-1328399948-170667a.jpg?updatedAt=1732207359642"
                alt={t('STE Audit leadership and financial advisory excellence', 'التميز المهني والاستشارات المالية في STE')}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
