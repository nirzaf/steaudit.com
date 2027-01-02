'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLocale } from './LocaleProvider';
import type { LucideIcon } from 'lucide-react';

export default function PageHero({ icon: Icon, eyebrowEn, eyebrowAr, titleEn, titleAr, subEn, subAr, crumbEn, crumbAr }: {
  icon: LucideIcon; eyebrowEn: string; eyebrowAr: string; titleEn: string; titleAr: string;
  subEn: string; subAr: string; crumbEn: string; crumbAr: string;
}) {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-brand-primary via-[#10233f] to-brand-primary-dark text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(56,178,172,.18),transparent_42%),radial-gradient(circle_at_85%_90%,rgba(43,108,176,.22),transparent_45%)]" />
      <div aria-hidden className="absolute inset-0 opacity-[.13] bg-[linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <nav aria-label={t('Breadcrumb', 'مسار التنقل')} className="mb-8 flex items-center gap-1.5 text-sm text-white/65">
          <Link href="/" className="hover:text-white transition-colors py-1">{t('Home', 'الرئيسية')}</Link>
          <ChevronRight size={14} aria-hidden className={isRTL ? 'rotate-180' : ''} />
          <span aria-current="page" className="text-brand-accent-alt font-medium">{t(crumbEn, crumbAr)}</span>
        </nav>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-brand-accent-alt">
            <Icon size={14} aria-hidden /> {t(eyebrowEn, eyebrowAr)}
          </span>
          <h1 style={{color:"#fff"}} className="mt-6 text-4xl md:text-5xl font-bold leading-[1.08] text-white">{t(titleEn, titleAr)}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/75 max-w-2xl">{t(subEn, subAr)}</p>
        </motion.div>
      </div>
      <div aria-hidden className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
    </div>
  );
}
