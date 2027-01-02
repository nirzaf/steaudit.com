'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ServiceCard from './ServiceCard';
import { Service, type ServiceCategory } from '../../types/service';
import { useLocale } from '../LocaleProvider';

interface ServicesListProps {
  services: Array<Omit<Service, 'icon'>>;
}

type FilterValue = 'all' | ServiceCategory;

const ServicesList = ({ services }: ServicesListProps) => {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  const [category, setCategory] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');

  const categories: Array<{ value: FilterValue; label: string }> = [
    { value: 'all', label: t('All Services', 'جميع الخدمات') },
    { value: 'audit', label: t('Audit & Tax', 'التدقيق والضرائب') },
    { value: 'accounting', label: t('Accounting & Payroll', 'المحاسبة والرواتب') },
    { value: 'advisory', label: t('Advisory & ERP', 'الاستشارات والأنظمة') },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCat = category === 'all' || service.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        service.title,
        service.description,
        service.titleAr ?? '',
        service.descriptionAr ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [services, category, query]);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div
          role="tablist"
          aria-label={t('Filter services by category', 'تصفية الخدمات حسب الفئة')}
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-brand-secondary to-brand-accent text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search services...', 'ابحث عن خدمة...')}
            aria-label={t('Search services', 'البحث في الخدمات')}
            className="field !min-h-[44px] !ps-10 !pe-9 text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('Clear search', 'مسح البحث')}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-slate-400 hover:text-slate-600 rounded-md"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-4 text-sm text-slate-500">
        {t(
          `Showing ${filtered.length} of ${services.length} services`,
          `عرض ${filtered.length} من أصل ${services.length} خدمة`
        )}
      </p>

      {/* Services Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, index) => (
            <ServiceCard
              key={service.title}
              id={service.id}
              title={locale === 'ar' ? service.titleAr || service.title : service.title}
              description={locale === 'ar' ? service.descriptionAr || service.description : service.description}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 text-center py-14 px-6 bg-white rounded-2xl border border-slate-200/80">
          <p className="text-lg font-semibold text-brand-primary">
            {t('No matching services found', 'لم يتم العثور على خدمات مطابقة')}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {t('Try a different keyword or reset the category filter.', 'جرب كلمة أخرى أو أعد تعيين تصفية الفئات.')}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="btn btn-secondary mt-5"
          >
            {t('Show all services', 'عرض جميع الخدمات')}
          </button>
        </div>
      )}
    </div>
  );
};

export default ServicesList;
