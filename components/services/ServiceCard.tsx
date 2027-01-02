'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon';
import { useLocale } from '../LocaleProvider';

interface ServiceCardProps {
  id?: string;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ id, title, description, index }: ServiceCardProps) => {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="relative group scroll-mt-28"
    >
      <div className="card card-hover h-full flex flex-col overflow-hidden">
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-brand-secondary/30 via-brand-accent/30 to-brand-accent-alt/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="flex-1 p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex-1 flex flex-col items-center text-center gap-4" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="w-full flex justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-brand-secondary/10 to-brand-accent/15 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_12px_36px_rgba(56,178,172,0.16)]">
                <ServiceIcon title={title} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-brand-primary group-hover:text-brand-secondary transition-colors duration-300">
              {title}
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-center">
            <Link
              href={`/contact?subject=${encodeURIComponent(title)}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary hover:text-brand-accent transition-colors"
            >
              <span>{t('Enquire about this service', 'استفسر عن هذه الخدمة')}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className={`transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`}
              />
            </Link>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-brand-secondary to-brand-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rtl:origin-right" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;
