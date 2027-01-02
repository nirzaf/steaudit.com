'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Phone,
    CheckCircle2,
    Calendar,
    Sparkles,
    ShieldCheck,
    FileCheck,
    Clock3
} from 'lucide-react';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';

function getUpcomingFilingYear(): number {
    const now = new Date();
    const year = now.getFullYear();
    const cutoff = new Date(year, 3, 30, 23, 59, 59); // 30 April
    return now > cutoff ? year + 1 : year;
}

export default function AuditFilingBanner() {
    const { locale, isRTL } = useLocale();
    const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
    const filingYear = getUpcomingFilingYear();

    const features = locale === 'ar'
        ? [
            'تأكد من جاهزية القوائم المالية قبل 30 أبريل',
            'التزم بالمتطلبات الرقابية دون قلق',
            'إرشاد خبير لتدقيق وضريبة سلسة',
            'عمليات مبسطة لتوفير الوقت'
        ]
        : [
            'Ensure all financials are ready before 30 April',
            'Meet regulatory standards without stress',
            'Expert guidance for smooth audits and tax',
            'Streamlined processes to save time'
        ];

    const services = locale === 'ar'
        ? [
            'التدقيق الخارجي والداخلي',
            'الاستشارات الضريبية',
            'مسك الدفاتر والمحاسبة',
            'خدمات التأكيد',
            'العناية الواجبة المالية',
            'التحقيقات الجنائية وغيرها',
            'الاستشارات التجارية',
            'خدمات ضريبة الأرباح الرأسمالية'
        ]
        : [
            'External & Internal Audit Services',
            'Tax Consultancy Services',
            'Book Keeping & Accounting',
            'Assurance Services',
            'Financial Due Diligence',
            'Forensic & Other Investigation',
            'Business Advisory & Consulting',
            'Capital Gain Tax Services'
        ];

    const steps = locale === 'ar'
        ? [
            {
                title: 'فحص الجاهزية',
                description: 'تحليل الفجوات، قائمة المستندات، أبرز المخاطر',
                icon: <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
            },
            {
                title: 'حزمة التدقيق',
                description: 'تحضير الأدلة، التسويات، الاعتمادات',
                icon: <FileCheck className="w-5 h-5 text-cyan-300 shrink-0" aria-hidden="true" />
            },
            {
                title: 'التقديم',
                description: 'إرسال قبل الموعد مع تحديثات الجهات المنظمة',
                icon: <Clock3 className="w-5 h-5 text-blue-200 shrink-0" aria-hidden="true" />
            },
        ]
        : [
            {
                title: 'Readiness Check',
                description: 'Gap analysis, document list, risk highlights',
                icon: <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
            },
            {
                title: 'Audit Pack',
                description: 'Evidence prepared, reconciliations, approvals',
                icon: <FileCheck className="w-5 h-5 text-cyan-300 shrink-0" aria-hidden="true" />
            },
            {
                title: 'Submission',
                description: 'Filed before deadline with regulator updates',
                icon: <Clock3 className="w-5 h-5 text-blue-200 shrink-0" aria-hidden="true" />
            },
        ];

    const stats = locale === 'ar'
        ? [
            { label: 'ملفات في الوقت المحدد', value: '98%', tone: 'from-emerald-300 to-teal-300' },
            { label: 'متوسط زمن الاستجابة', value: '< 24 ساعة', tone: 'from-cyan-300 to-blue-300' },
            { label: 'خبرة في قطر', value: '+15 سنة', tone: 'from-blue-300 to-indigo-300' },
        ]
        : [
            { label: 'On-time filings', value: '98%', tone: 'from-emerald-300 to-teal-300' },
            { label: 'Avg. response', value: '< 24 hrs', tone: 'from-cyan-300 to-blue-300' },
            { label: 'Qatar experience', value: '15+ yrs', tone: 'from-blue-300 to-indigo-300' },
        ];

    return (
        <section className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-20 lg:py-24" dir={isRTL ? 'rtl' : 'ltr'}>
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute -start-32 -top-24 h-64 w-64 sm:h-96 sm:w-96 bg-blue-600/20 blur-3xl rounded-full" />
                <div className="absolute -end-20 top-10 h-64 w-64 sm:h-[26rem] sm:w-[26rem] bg-cyan-400/10 blur-[90px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.15),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(56,189,248,0.14),transparent_30%)]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                    {/* Left Column: Headlines & Call to Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold shadow-lg shadow-blue-900/30">
                            <Sparkles className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                            <span className="tracking-wide text-blue-100">
                                {t('January – April Filing Season', 'موسم التقديم من يناير إلى أبريل')}
                            </span>
                        </div>

                        {/* Heading */}
                        <div className="space-y-4">
                            <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-blue-200/80">
                                {t('Audit & Tax Readiness', 'جاهزية التدقيق والضرائب')}
                            </p>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
                                <span className="block text-white mb-2">
                                    {t('File early.', 'قدّم مبكراً.')}
                                </span>
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-emerald-200">
                                    {t('Avoid penalties.', 'تجنب الغرامات.')}
                                </span>
                            </h2>
                            <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-xl">
                                {t(
                                    `A dedicated filing squad that prepares your audit pack, aligns with regulators, and keeps your team ahead of the 30 April ${filingYear} deadline.`,
                                    `فريق مختص بالتقديم يجهز حزمة التدقيق، ينسق مع الجهات المنظمة، ويحافظ على جاهزيتك قبل موعد 30 أبريل ${filingYear}.`
                                )}
                            </p>
                        </div>

                        {/* Cards Grid */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            {/* Deadline Card */}
                            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 shadow-xl group hover:bg-white/10 transition-colors">
                                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-50" />
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/40 to-orange-400/40 border border-red-200/20 shrink-0">
                                        <Calendar className="w-6 h-6 text-orange-50" aria-hidden="true" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs uppercase tracking-wide text-red-100/90 font-medium">
                                            {t('Deadline', 'الموعد النهائي')}
                                        </p>
                                        <p className="text-xl sm:text-2xl font-bold text-white">30 {t('April', 'أبريل')} {filingYear}</p>
                                        <p className="text-xs sm:text-sm text-red-100/80 leading-snug">
                                            {t('QR 500 per day late penalty', 'غرامة 500 ريال في اليوم للتأخير')}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Coverage Card */}
                            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-blue-500/10 backdrop-blur-md p-5 shadow-xl group hover:from-emerald-500/20 hover:via-cyan-500/20 hover:to-blue-500/20 transition-colors">
                                <div className="absolute -end-10 -top-10 h-24 w-24 bg-emerald-400/20 rounded-full blur-3xl" aria-hidden="true" />
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-white/10 border border-white/10 shrink-0">
                                        <ShieldCheck className="w-6 h-6 text-emerald-200" aria-hidden="true" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs uppercase tracking-wide text-emerald-100/90 font-medium">
                                            {t('Coverage', 'التغطية')}
                                        </p>
                                        <p className="text-xl sm:text-2xl font-bold text-white">{t('End-to-end', 'شامل')}</p>
                                        <p className="text-xs sm:text-sm text-emerald-100/80 leading-snug">
                                            {t('Audit pack, filings, regulator updates', 'حزمة التدقيق، التقديمات، تحديثات الجهات المنظمة')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-3">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="min-w-0 rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center shadow-lg hover:bg-white/10 transition-colors"
                                >
                                    <div className={`text-lg min-[420px]:text-xl sm:text-2xl font-extrabold leading-tight break-words bg-gradient-to-r ${stat.tone} bg-clip-text text-transparent`}>
                                        {stat.value}
                                    </div>
                                    <p className="mt-1 text-xs sm:text-sm text-blue-100/80 font-medium leading-snug">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <a
                                href="tel:+97450008194"
                                className="group relative flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-brand-secondary to-brand-accent px-6 py-4 text-base sm:text-lg font-bold text-white shadow-2xl shadow-blue-900/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-900/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
                            >
                                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform shrink-0" aria-hidden="true" />
                                <span>
                                    {t('Call Now: ', 'اتصل الآن: ')}
                                    <span dir="ltr">+974 5000 8194</span>
                                </span>
                            </a>
                            <Link
                                href="/contact?subject=Annual%20Audit%20%26%20Tax%20Filing"
                                className="flex items-center justify-center gap-2 rounded-xl border border-cyan-200/30 bg-white/5 px-6 py-4 text-base font-semibold text-cyan-50 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:border-cyan-200/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
                            >
                                <span>{t('Schedule a consultation', 'احجز استشارة')}</span>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Column: Features & Services */}
                    <motion.div
                        initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Main Info Card */}
                        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-2xl overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300" />

                            {/* Features List */}
                            <div className="p-6 sm:p-8 border-b border-white/10 space-y-6">
                                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                                    <span className="h-7 w-1 rounded-full bg-gradient-to-b from-blue-400 to-cyan-300" aria-hidden="true" />
                                    {t('Why file early with STE', 'لماذا تقدّم مبكراً مع STE')}
                                </h3>
                                <ul className="grid gap-3">
                                    {features.map((feature, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: isRTL ? -10 : 10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.08 * idx }}
                                            className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                                            <span className="text-sm sm:text-base text-blue-50/90 font-medium">{feature}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Steps Grid */}
                                <div className="grid gap-3 sm:grid-cols-3 pt-2">
                                    {steps.map((step) => (
                                        <div
                                            key={step.title}
                                            className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-sm text-blue-50/90 space-y-2 hover:bg-white/10 transition-colors"
                                        >
                                            <div className="flex items-center gap-2 font-semibold text-white">
                                                {step.icon}
                                                <span className="truncate">{step.title}</span>
                                            </div>
                                            <p className="text-xs leading-relaxed text-blue-100/75">{step.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Key Services Tags */}
                            <div className="p-6 sm:p-8 space-y-5 bg-white/[0.03]">
                                <h3 className="text-lg sm:text-xl font-semibold text-white flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" aria-hidden="true" />
                                    {t('Our key services', 'خدماتنا الرئيسية')}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {services.map((service) => (
                                        <span
                                            key={service}
                                            className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-blue-50/90 border border-white/10 hover:bg-white/15 hover:border-cyan-300/30 transition-all"
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" aria-hidden="true" />
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Trusted By Logos */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl p-5 sm:p-6"
                        >
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-start">
                                <div className="space-y-1">
                                    <p className="text-xs uppercase tracking-wide text-blue-100/60 font-semibold">{t('Trusted by', 'موثوق من')}</p>
                                    <p className="text-base sm:text-lg font-semibold text-white">
                                        {t('Regional regulators & alliances', 'جهات تنظيمية وتحالفات إقليمية')}
                                    </p>
                                </div>
                                <div className="flex flex-wrap justify-center gap-4">
                                    {[
                                        { src: '/assets/images/qdb-logo.webp', alt: 'Qatar Development Bank' },
                                        { src: '/assets/images/qfc-logo.png', alt: 'Qatar Financial Centre' },
                                        { src: '/assets/images/primeglobal-logo.png', alt: 'PrimeGlobal' }
                                    ].map((logo) => (
                                        <div
                                            key={logo.alt}
                                            className="h-10 w-24 sm:h-12 sm:w-28 rounded-lg bg-white/95 px-3 py-1 flex items-center justify-center shadow-lg border border-white/60 hover:scale-105 transition-transform"
                                        >
                                            <Image
                                                src={logo.src}
                                                alt={logo.alt}
                                                width={112}
                                                height={48}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
