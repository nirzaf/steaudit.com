'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './services/ServiceIcon';
import { services as servicesData } from '../data/services';
import { useLocale } from './LocaleProvider';

export default function Services() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  return (
    <section id="services" className="bg-gradient-to-b from-brand-neutral/60 via-white to-white pb-20 pt-24" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-secondary mb-3">
            {t('What we do', 'ماذا نقدم')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-primary mb-4">
            {t('Services built around your business', 'خدمات مصممة حول عملك')}
          </h2>
          <p className="text-lg sm:text-xl text-brand-primary/70 max-w-2xl mx-auto leading-relaxed">
            {t(
              'Audit, tax, accounting and advisory under one roof in Doha — so nothing falls between providers, and every deadline is owned.',
              'التدقيق والضرائب والمحاسبة والاستشارات تحت سقف واحد في الدوحة — حتى لا يضيع شيء بين مقدمي الخدمات، ويكون لكل موعد نهائي مسؤول واضح.'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.slice(0, 9).map((service, index) => {
            const displayTitle = locale === 'ar' ? service.titleAr : service.title;
            return (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                viewport={{ once: true }}
                key={service.id}
                className="group relative card card-hover overflow-hidden flex flex-col"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary/5 via-white to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-7 sm:p-8 flex-1 flex flex-col items-center text-center gap-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-brand-secondary/10 to-brand-accent/10 flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_12px_36px_rgba(56,178,172,0.16)]">
                    <ServiceIcon title={service.title} />
                  </div>
                  <h3 className="text-xl font-bold text-brand-primary group-hover:text-brand-secondary transition-colors duration-300">
                    {displayTitle}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base flex-1">
                    {locale === 'ar' ? service.descriptionAr : service.description}
                  </p>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(displayTitle)}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary hover:text-brand-accent transition-colors"
                  >
                    <span>{t('Enquire', 'استفسر')}</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className={`transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`}
                    />
                  </Link>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-brand-secondary to-brand-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rtl:origin-right" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <p className="text-lg text-brand-primary/70">
            {t('Not sure which service you need?', 'لست متأكداً من الخدمة التي تحتاجها؟')}
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/services"
              className="btn btn-primary"
            >
              {t(`View all ${servicesData.length} services`, `عرض جميع الخدمات (${servicesData.length})`)}
            </Link>
            <Link
              href="/contact"
              className="btn btn-secondary"
            >
              {t('Talk to our team', 'تحدث إلى فريقنا')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
