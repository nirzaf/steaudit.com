'use client';
import { Briefcase } from 'lucide-react';
import PageHero from '../PageHero';
export default function HeroSection() {
  return <PageHero icon={Briefcase} eyebrowEn="Our services" eyebrowAr="خدماتنا" titleEn="Services that move your business forward" titleAr="خدمات تدفع أعمالك إلى الأمام" subEn="Comprehensive auditing and consultancy services for your business — partner-led, deadline-driven, and tailored to how you operate in Qatar." subAr="خدمات تدقيق واستشارات شاملة لأعمالك — بقيادة الشركاء، وملتزمة بالمواعيد، ومصممة لتناسب طريقة عملك في قطر." crumbEn="Services" crumbAr="الخدمات" />;
}
