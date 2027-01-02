'use client';

import { useState, type ComponentType } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '@/components/LocaleProvider';
import {
    Clock,
    FileText,
    CreditCard,
    Lock,
    Shield,
    RefreshCcw,
    Laptop,
    PenTool,
    MessageSquare,
    ClipboardCheck,
    Cpu,
    UserCheck,
    TrendingUp,
    LayoutGrid,
    BookOpen,
    Landmark,
    Globe,
    BarChart3,
    FileSpreadsheet,
    Wallet,
    ArrowDownLeft,
    Truck,
    Percent,
    Building2,
    Calculator,
    Package,
    Users,
    Combine,
    Receipt,
    ArrowRight
} from 'lucide-react';

interface FlowStepProps {
    icon: ComponentType<{ className?: string }>;
    title: string;
    description: string;
    stepNumber: number;
    isLast?: boolean;
}

const FlowStep = ({ icon: Icon, title, description, stepNumber, isLast }: FlowStepProps) => (
    <div className="relative flex flex-col items-center text-center group flex-1">
        {/* Step Marker */}
        <motion.div
            whileHover={{ scale: 1.06 }}
            className="w-16 h-16 rounded-2xl bg-white border-2 border-brand-secondary/30 flex items-center justify-center shadow-md relative z-10 transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-secondary group-hover:to-brand-accent group-hover:border-transparent"
        >
            <Icon className="w-7 h-7 text-brand-secondary group-hover:text-white transition-colors duration-300" />
            <span className="absolute -top-2 -end-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary text-[11px] font-bold text-white shadow">
                {stepNumber}
            </span>
        </motion.div>

        {/* Content */}
        <div className="mt-5">
            <h4 className="text-base font-bold text-brand-primary mb-1.5">{title}</h4>
            <p className="text-sm text-slate-600 max-w-[220px] leading-relaxed">{description}</p>
        </div>

        {/* Connector Line (Desktop) */}
        {!isLast && (
            <div
                aria-hidden="true"
                className="hidden lg:block absolute top-8 start-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-[2px] bg-gradient-to-r rtl:bg-gradient-to-l from-brand-secondary/40 to-brand-accent/40 z-0"
            />
        )}
    </div>
);

export default function CrmMarketingSection() {
    const { isRTL } = useLocale();
    const [activeTab, setActiveTab] = useState(0);

    const content = {
        eyebrow: isRTL ? 'منصة التدقيق الرقمية' : 'Digital Audit Platform',
        title: isRTL
            ? 'تدقيق إس تي إي: إعادة تعريف التميز عبر التكنولوجيا'
            : 'Technology-Driven Auditing & Client Portal',
        description: isRTL
            ? 'دمجنا نظام إدارة تدقيق متطور في عملياتنا الأساسية لضمان حصول عملائنا على شفافية كاملة، وتواصل فوري، وإنجاز دقيق في الوقت المحدد.'
            : 'We integrate a dedicated Auditing Management System into our core operations, giving clients transparent milestones, instant document access, and on-time delivery.',
        sections: [
            {
                id: 'efficiency',
                tabLabel: isRTL ? 'الكفاءة' : 'Efficiency',
                title: isRTL ? 'الكفاءة في جوهرها' : 'Efficiency at Its Core',
                description: isRTL
                    ? 'يتيح لنا نظام إدارة المشاريع والعلاقات الخاص بنا تبسيط كل خطوة من خطوات دورة التدقيق:'
                    : 'Our proprietary CRM and project management platform streamlines every step of the auditing lifecycle:',
                features: [
                    {
                        icon: <Clock className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'إدارة المشاريع بدقة' : 'Precision Project Management',
                        text: isRTL
                            ? 'تتبع المعالم وإدارة المهام في الوقت الفعلي لضمان إنجاز التدقيق في الوقت المحدد.'
                            : 'Track every audit milestone with real-time task management so audits finish on time with zero oversight.'
                    },
                    {
                        icon: <FileText className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'تقارير التدقيق الآلية' : 'Automated Audit Reporting',
                        text: isRTL
                            ? 'من إعلانات التدقيق إلى تقارير الرأي، يقوم نظامنا بأتمتة التوثيق لتقليل الأخطاء.'
                            : 'From Audit Announcements to Opinion Reports, automated documentation reduces manual error and upholds standards.'
                    },
                    {
                        icon: <CreditCard className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'عمليات مالية سلسة' : 'Seamless Financial Operations',
                        text: isRTL
                            ? 'تقديرات فورية وفواتير آلية متعددة العملات ومعالجة دفع آمنة.'
                            : 'Instant estimates, automated multi-currency invoicing, and secure payment processing in one place.'
                    }
                ]
            },
            {
                id: 'portal',
                tabLabel: isRTL ? 'بوابة العملاء' : 'Client Portal',
                title: isRTL ? 'تفاعل غير مسبوق مع العملاء' : 'Unmatched Client Interactivity',
                description: isRTL
                    ? 'نحن لا نعمل من أجلك فقط؛ بل نعمل معك من خلال بوابة تفاعلية مخصصة:'
                    : 'Our interactive portal bridges the gap between auditors and your finance team:',
                features: [
                    {
                        icon: <Laptop className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'بوابة عملاء آمنة 24/7' : 'Secure 24/7 Client Portal',
                        text: isRTL
                            ? 'الوصول إلى مستنداتك وتقدم التدقيق والبيانات التاريخية في أي وقت ومن أي مكان.'
                            : 'Access documents, live audit progress, and historical records anytime from a single source of truth.'
                    },
                    {
                        icon: <PenTool className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'التحول الرقمي' : 'Digital Transformation',
                        text: isRTL
                            ? 'قل وداعاً للأعمال الورقية من خلال التوقيع الرقمي والمقترحات الآلية.'
                            : 'Review and approve proposals and engagement letters digitally with built-in e-signature support.'
                    },
                    {
                        icon: <MessageSquare className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'تواصل شفاف' : 'Transparent Communication',
                        text: isRTL
                            ? 'نظام تذاكر متكامل وإشعارات فورية عبر البريد الإلكتروني والرسائل القصيرة.'
                            : 'Integrated ticketing and real-time email/SMS notifications keep you informed at every milestone.'
                    }
                ]
            },
            {
                id: 'security',
                tabLabel: isRTL ? 'الأمان والامتثال' : 'Security & Trust',
                title: isRTL ? 'الأمان والامتثال والثقة' : 'Safety, Compliance, and Trust',
                description: isRTL
                    ? 'بياناتك هي أثمن أصولك، ونحن نحميها بأمان على مستوى المؤسسات:'
                    : 'Your financial data is protected with enterprise-grade security controls:',
                features: [
                    {
                        icon: <Lock className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'أمان على مستوى المؤسسات' : 'Enterprise-Grade Security',
                        text: isRTL
                            ? 'حماية كل تفاعل من خلال المصادقة الثنائية وسجلات النشاط التفصيلية.'
                            : 'Protected by Two-Factor Authentication (2FA) and full audit trails so only authorized personnel access sensitive data.'
                    },
                    {
                        icon: <Shield className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'الامتثال وخصوصية البيانات' : 'GDPR & Data Privacy',
                        text: isRTL
                            ? 'أدوات قوية لإدارة الموافقة على البيانات والخصوصية وفقاً للوائح الدولية.'
                            : 'Robust data consent and privacy controls aligned with international regulatory standards.'
                    },
                    {
                        icon: <RefreshCcw className="w-6 h-6 text-brand-secondary" />,
                        title: isRTL ? 'سلامة البيانات' : 'Data Integrity',
                        text: isRTL
                            ? 'نسخ احتياطية مشفرة ومؤتمتة تضمن سلامة بياناتك وقابليتها للاسترداد.'
                            : 'Automated, encrypted backups keep your records safe and recoverable under any circumstances.'
                    }
                ]
            }
        ],
        empoweringTitle: isRTL ? 'تمكين نجاح عملك' : 'Empowering Your Business Success',
        empoweringText: isRTL
            ? 'باختيارك إس تي إي للتدقيق، فأنت تتعاون مع شركة تستفيد من التكنولوجيا لتقديم رؤى أعمق ونتائج أسرع ووضوح مالي استراتيجي.'
            : 'By choosing STE Auditing, you partner with a firm that combines technology and partner-led expertise for deeper insights, faster turnaround, and strategic financial clarity.',
        ctaButton: isRTL ? 'تسجيل الدخول إلى بوابة CRM' : 'Login to CRM Portal',
        accounting: {
            title: isRTL ? 'نظام المحاسبة المتكامل لـ STE للتدقيق' : 'Bespoke Accounting System for STE Auditing',
            subtitle: isRTL
                ? 'ارتقِ بإدارتك المالية مع نظام محاسبة متكامل مصمم خصيصاً لتلبية احتياجاتك الاحترافية.'
                : 'Elevate your financial management with an integrated accounting system tailored for STE Auditing operations.',
            flowTitle: isRTL ? 'كيف تعمل الدورة المحاسبية' : 'How the Accounting Lifecycle Works',
            advancedFeaturesTitle: isRTL ? 'قدرات متقدمة' : 'Advanced Capabilities',
            coreFeatures: [
                {
                    icon: <LayoutGrid className="w-5 h-5 text-brand-secondary" />,
                    title: isRTL ? 'دليل الحسابات' : 'Chart of Accounts',
                    text: isRTL ? 'فئات منظمة للأصول والالتزامات وحقوق الملكية والدخل والمصاريف.' : 'Structured categories for assets, liabilities, equity, income, and expenses.'
                },
                {
                    icon: <BookOpen className="w-5 h-5 text-brand-secondary" />,
                    title: isRTL ? 'القيد المزدوج' : 'Double-Entry Bookkeeping',
                    text: isRTL ? 'دفاتر يومية وأستاذ دقيقة مع إدارة كاملة للقيود.' : 'Accurate ledgers and journals with comprehensive entry management.'
                },
                {
                    icon: <Landmark className="w-5 h-5 text-brand-secondary" />,
                    title: isRTL ? 'التسوية البنكية' : 'Banking & Reconciliation',
                    text: isRTL ? 'تتبع واستيراد المعاملات البنكية ومطابقتها مع الكشوف.' : 'Track bank transactions and reconcile accounts with ease.'
                },
                {
                    icon: <Globe className="w-5 h-5 text-brand-secondary" />,
                    title: isRTL ? 'دعم العملات المتعددة' : 'Multi-Currency Support',
                    text: isRTL ? 'تحويلات العملات في الوقت الفعلي للتعامل مع العملاء الدوليين.' : 'Real-time currency conversions for seamless international operations.'
                },
                {
                    icon: <BarChart3 className="w-5 h-5 text-brand-secondary" />,
                    title: isRTL ? 'التقارير المالية' : 'Financial Reports',
                    text: isRTL ? 'الأرباح والخسائر، الميزانية العمومية، التدفقات النقدية، وملخصات الضرائب.' : 'Professional P&L, Balance Sheets, Cash Flow, and Tax summaries.'
                }
            ],
            advancedFeatures: [
                { icon: FileSpreadsheet, title: isRTL ? 'إدارة الفواتير' : 'Invoice Management' },
                { icon: Wallet, title: isRTL ? 'إدارة المصاريف' : 'Expense Management' },
                { icon: ArrowDownLeft, title: isRTL ? 'الحسابات المدينة' : 'Accounts Receivable' },
                { icon: Truck, title: isRTL ? 'إدارة الموردين' : 'Vendor Management' },
                { icon: Percent, title: isRTL ? 'إدارة الضرائب' : 'Tax Management' },
                { icon: Building2, title: isRTL ? 'تعدد الشركات' : 'Multi-Company' },
                { icon: Calculator, title: isRTL ? 'الميزانية والتنبؤ' : 'Budget & Forecast' },
                { icon: Package, title: isRTL ? 'الأصول الثابتة' : 'Fixed Assets' },
                { icon: Users, title: isRTL ? 'تكامل الرواتب' : 'Payroll Integration' },
                { icon: LayoutGrid, title: isRTL ? 'تكامل المخزون' : 'Inventory Integration' },
                { icon: Combine, title: isRTL ? 'الربط البنكي' : 'Bank Integration' },
            ]
        },
    };

    const currentSection = content.sections[activeTab];

    return (
        <section className="py-20 bg-site-bg border-y border-slate-200/80" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <p className="eyebrow justify-center mb-3">{content.eyebrow}</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary mb-4">
                        {content.title}
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        {content.description}
                    </p>
                </motion.div>

                {/* Interactive Tabbed CRM Pillars */}
                <div className="card p-6 sm:p-10">
                    <div
                        role="tablist"
                        aria-label={isRTL ? 'مزايا نظام إدارة التدقيق' : 'Auditing Management System Pillars'}
                        className="flex flex-wrap justify-center gap-2 mb-8 pb-6 border-b border-slate-200/80"
                    >
                        {content.sections.map((section, idx) => {
                            const selected = activeTab === idx;
                            return (
                                <button
                                    key={section.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    aria-controls={`crm-panel-${section.id}`}
                                    id={`crm-tab-${section.id}`}
                                    onClick={() => setActiveTab(idx)}
                                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 ${
                                        selected
                                            ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-md shadow-brand-secondary/20'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                                    }`}
                                >
                                    {section.tabLabel}
                                </button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSection.id}
                            id={`crm-panel-${currentSection.id}`}
                            role="tabpanel"
                            aria-labelledby={`crm-tab-${currentSection.id}`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                        >
                            <div className="mb-8 text-center md:text-start">
                                <h3 className="text-2xl font-bold text-brand-primary mb-2">{currentSection.title}</h3>
                                <p className="text-slate-600">{currentSection.description}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {currentSection.features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="bg-slate-50/90 p-6 rounded-2xl border border-slate-200/70 hover:border-brand-secondary/30 hover:bg-white hover:shadow-md transition-all duration-200"
                                    >
                                        <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center mb-5">
                                            {feature.icon}
                                        </div>
                                        <h4 className="text-lg font-bold text-brand-primary mb-2">{feature.title}</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed">{feature.text}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Visual Audit Flow Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <div className="text-center mb-12">
                        <h3 className="text-2xl sm:text-3xl font-bold text-brand-primary mb-3">
                            {isRTL ? 'كيف يعمل نظام إدارة التدقيق الخاص بنا' : 'How Our Auditing Management System Works'}
                        </h3>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            {isRTL
                                ? 'عملية مبسطة ومؤتمتة تضمن الدقة والشفافية في كل خطوة.'
                                : 'A streamlined, automated process ensuring accuracy and transparency at every step.'}
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-4">
                        <FlowStep
                            stepNumber={1}
                            icon={ClipboardCheck}
                            title={isRTL ? 'إعداد التدقيق' : 'Audit Setup'}
                            description={isRTL ? 'بدء المشروع وتحديد المعالم من خلال بوابة CRM المتكاملة.' : 'Project initiation and milestone setting through our integrated CRM portal.'}
                        />
                        <FlowStep
                            stepNumber={2}
                            icon={Cpu}
                            title={isRTL ? 'التحليل الذكي' : 'Smart Analysis'}
                            description={isRTL ? 'معالجة البيانات آلياً لتقليل الأخطاء البشرية وضمان الامتثال.' : 'Automated data processing to reduce human error and ensure compliance.'}
                        />
                        <FlowStep
                            stepNumber={3}
                            icon={UserCheck}
                            title={isRTL ? 'مراجعة العميل' : 'Client Review'}
                            description={isRTL ? 'تفاعل مباشر وبوابة آمنة للمراجعة والتوقيعات الرقمية.' : 'Real-time interaction and secure portal for reviews and digital signatures.'}
                        />
                        <FlowStep
                            stepNumber={4}
                            isLast
                            icon={TrendingUp}
                            title={isRTL ? 'الوضوح الاستراتيجي' : 'Strategic Clarity'}
                            description={isRTL ? 'تقديم رؤى مالية دقيقة تمكنك من اتخاذ قرارات نمو واثقة.' : 'Delivering precise financial insights that empower confident growth decisions.'}
                        />
                    </div>
                </motion.div>

                {/* Accounting Module Section */}
                <div id="accounting-module" className="mt-20 pt-16 border-t border-slate-200/80">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-xs font-bold mb-4 uppercase tracking-wider">
                            {isRTL ? 'حلول مالية متكاملة' : 'Integrated Financial Solutions'}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary mb-4">
                            {content.accounting.title}
                        </h2>
                        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                            {content.accounting.subtitle}
                        </p>
                    </motion.div>

                    {/* Accounting Lifecycle */}
                    <div className="mb-14">
                        <h3 className="text-xl font-bold text-brand-primary text-center mb-10">{content.accounting.flowTitle}</h3>
                        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-4">
                            <FlowStep
                                stepNumber={1}
                                icon={Receipt}
                                title={isRTL ? 'التقاط المعاملات' : 'Transaction Capture'}
                                description={isRTL ? 'فواتير، مصاريف، وتغذيات بنكية في مكان واحد.' : 'Invoices, expenses, and bank feeds simplified in one place.'}
                            />
                            <FlowStep
                                stepNumber={2}
                                icon={BookOpen}
                                title={isRTL ? 'محرك القيد المزدوج' : 'Double-Entry Engine'}
                                description={isRTL ? 'إنشاء تلقائي للقيود المحاسبية بدقة تامة.' : 'Automated journal entries for complete financial accuracy.'}
                            />
                            <FlowStep
                                stepNumber={3}
                                icon={Combine}
                                title={isRTL ? 'تسوية شاملة' : 'Global Reconciliation'}
                                description={isRTL ? 'مطابقة ذكية عبر العملات والحسابات المتعددة.' : 'Smart matching across currencies and bank accounts.'}
                            />
                            <FlowStep
                                stepNumber={4}
                                isLast
                                icon={BarChart3}
                                title={isRTL ? 'التمكن المالي' : 'Financial Mastery'}
                                description={isRTL ? 'تقارير وتحليلات فورية لدعم قراراتك.' : 'Real-time reports and analytics to guide your growth.'}
                            />
                        </div>
                    </div>

                    {/* Core Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
                        {content.accounting.coreFeatures.map((feature, idx) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.06 }}
                                className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-secondary/30 transition-all"
                            >
                                <div className="w-10 h-10 bg-brand-secondary/10 rounded-xl flex items-center justify-center mb-4">
                                    {feature.icon}
                                </div>
                                <h4 className="font-bold text-brand-primary mb-1.5 text-sm">{feature.title}</h4>
                                <p className="text-xs text-slate-600 leading-relaxed">{feature.text}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Advanced Features */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
                        <h3 className="text-lg font-bold text-brand-primary mb-6 text-center">{content.accounting.advancedFeaturesTitle}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {content.accounting.advancedFeatures.map((feature) => {
                                const Icon = feature.icon;
                                return (
                                    <div
                                        key={feature.title}
                                        className="flex flex-col items-center text-center gap-2.5 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-brand-secondary/10 flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-brand-secondary" aria-hidden="true" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-700 leading-snug">{feature.title}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* CRM Portal CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-16 bg-gradient-to-br from-brand-primary via-[#10233f] to-brand-primary-dark rounded-3xl p-8 md:p-12 text-center text-white shadow-xl"
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        {content.empoweringTitle}
                    </h3>
                    <p className="text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                        {content.empoweringText}
                    </p>

                    <a
                        href="https://crm.steaudit.com/authentication/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-12 px-8 py-4 rounded-xl bg-brand-accent-alt text-base font-bold text-brand-primary-dark shadow-lg shadow-black/30 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary-dark"
                    >
                        <span>{content.ctaButton}</span>
                        <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
