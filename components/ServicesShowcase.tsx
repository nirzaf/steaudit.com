"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Clock, Users, BarChart2, PieChart, ArrowRight } from "lucide-react";
import { Lottie } from "lottie-react";
import { useLocale } from "./LocaleProvider";

// Import service icons animations
import financialStatementAnimation from "@/public/assets/animations/financial-statement.json";
import consultingAnimation from "@/public/assets/animations/consulting.json";
import auditAnimation from "@/public/assets/animations/audit.json";
import accountingAnimation from "@/public/assets/animations/accounting.json";
import budgetingAnimation from "@/public/assets/animations/budgeting.json";
import payrollAnimation from "@/public/assets/animations/payroll.json";

const services = [
  {
    id: "external-audit",
    title: "External Audit",
    titleAr: "التدقيق الخارجي",
    description:
      "Comprehensive audit services ensuring compliance and accuracy.",
    descriptionAr: "خدمات تدقيق شاملة تضمن الامتثال والدقة.",
    icon: FileText,
    animation: auditAnimation,
    color: "#3B82F6",
    gradient: "from-blue-400 to-cyan-400",
    shadow: "shadow-blue-500/20",
  },
  {
    id: "real-time-accounting-software",
    title: "Real Time Accounting",
    titleAr: "محاسبة فورية",
    description:
      "Modern cloud-based solutions for real-time financial tracking.",
    descriptionAr: "حلول سحابية حديثة للتتبع المالي الفوري.",
    icon: Clock,
    animation: accountingAnimation,
    color: "#8B5CF6",
    gradient: "from-purple-400 to-indigo-400",
    shadow: "shadow-purple-500/20",
  },
  {
    id: "consulting",
    title: "Consulting",
    titleAr: "الاستشارات",
    description: "Expert guidance for business growth and optimization.",
    descriptionAr: "إرشاد خبير لنمو الأعمال وتحسين الأداء.",
    icon: Users,
    animation: consultingAnimation,
    color: "#06B6D4",
    gradient: "from-cyan-400 to-teal-400",
    shadow: "shadow-cyan-500/20",
  },
  {
    id: "financial-statements",
    title: "Financial Statements",
    titleAr: "القوائم المالية",
    description: "Detailed financial reporting and analysis.",
    descriptionAr: "تقارير وتحليلات مالية مفصلة.",
    icon: BarChart2,
    animation: financialStatementAnimation,
    color: "#10B981",
    gradient: "from-emerald-400 to-teal-400",
    shadow: "shadow-emerald-500/20",
  },
  {
    id: "budgeting",
    title: "Budgeting",
    titleAr: "إعداد الميزانية",
    description: "Strategic budget planning and management.",
    descriptionAr: "تخطيط وإدارة استراتيجية للميزانية.",
    icon: PieChart,
    animation: budgetingAnimation,
    color: "#F59E0B",
    gradient: "from-amber-400 to-orange-400",
    shadow: "shadow-amber-500/20",
  },
  {
    id: "payroll-services",
    title: "Payroll Services",
    titleAr: "خدمات الرواتب",
    description: "Comprehensive payroll management solutions.",
    descriptionAr: "حلول شاملة لإدارة الرواتب.",
    icon: Users,
    animation: payrollAnimation,
    color: "#EF4444",
    gradient: "from-rose-400 to-red-400",
    shadow: "shadow-rose-500/20",
  },
];

export default function ServicesShowcase() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const reduceMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const isPaused = isHoverPaused || isFocusPaused;

  useEffect(() => {
    if (isPaused || reduceMotion) return;
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, reduceMotion]);

  const current = services[activeService];

  return (
    <section
      className="py-20 sm:py-24 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 relative"
      dir={isRTL ? "rtl" : "ltr"}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusPaused(false);
        }
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 start-0 w-96 h-96 bg-blue-500 rounded-full filter blur-[100px] animate-blob" />
        <div className="absolute top-1/2 end-0 w-96 h-96 bg-teal-500 rounded-full filter blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 start-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-[100px] animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent-alt mb-3">
            {t("Core Practice Areas", "مجالات الممارسة الأساسية")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-accent-alt to-blue-300">
              {t("Exceptional Services", "خدمات استثنائية")}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
            {t(
              "Explore our comprehensive range of professional services",
              "اكتشف مجموعتنا الشاملة من الخدمات المهنية"
            )}
          </p>
        </motion.div>

        {/* Desktop Orbital Showcase (md+) */}
        <div ref={containerRef} className="hidden md:block relative h-[480px] mb-10">
          {/* Central Orbital Path */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border-2 border-dashed border-white/15"
            role="group"
            aria-label={t("Core services selector", "اختيار الخدمات الأساسية")}
          >
            {services.map((service, index) => {
              const angle = ((index * (360 / services.length) - 90) * Math.PI) / 180;
              const x = Number((200 * Math.cos(angle)).toFixed(3));
              const y = Number((200 * Math.sin(angle)).toFixed(3));
              const isSelected = activeService === index;
              const ServiceIconComp = service.icon;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={locale === "ar" ? service.titleAr : service.title}
                  className={`absolute w-16 h-16 -ml-8 -mt-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                    isSelected ? "scale-125 z-20 ring-2 ring-white/70" : "scale-100 z-10 opacity-85 hover:opacity-100"
                  }`}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    background: `linear-gradient(135deg, ${service.color}cc, ${service.color}70)`,
                    boxShadow: isSelected ? `0 0 28px ${service.color}` : "none",
                  }}
                  onClick={() => setActiveService(index)}
                  whileHover={{ scale: isSelected ? 1.25 : 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ServiceIconComp className="w-7 h-7 text-white" aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>

          {/* Central Service Display */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center overflow-hidden border border-white/15"
            animate={{
              boxShadow: `0 0 50px ${current.color}45`,
            }}
            transition={{ duration: 0.45 }}
          >
            <div
              className="w-full h-full flex items-center justify-center p-6 relative z-0"
              role="img"
              aria-label={`${t("Illustration for", "توضيح لـ")} ${locale === "ar" ? current.titleAr : current.title}`}
            >
              <Lottie
                src={current.animation}
                autoplay={!reduceMotion}
                loop={!reduceMotion}
                style={{ width: "100%", height: "100%", opacity: 0.95 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Service Details Card */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className={`max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/15 shadow-xl ${current.shadow}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3
                className={`text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${current.gradient}`}
              >
                {locale === "ar" ? current.titleAr : current.title}
              </h3>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {locale === "ar" ? current.descriptionAr : current.description}
              </p>
            </div>
            <Link
              href={`/services#${current.id}`}
              className="inline-flex items-center gap-2 shrink-0 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition-colors self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>{t("Learn more", "اعرف المزيد")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Service Selection Pills (Accessible on all viewports) */}
        <div
          role="group"
          aria-label={t("Select a service", "اختر خدمة")}
          className="flex flex-wrap justify-center gap-2 mt-8"
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              aria-pressed={activeService === index}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                activeService === index
                  ? `bg-gradient-to-r ${service.gradient} text-slate-950 shadow-md`
                  : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
              }`}
              onClick={() => setActiveService(index)}
            >
              {locale === "ar" ? service.titleAr : service.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
