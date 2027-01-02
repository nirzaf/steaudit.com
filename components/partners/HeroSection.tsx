'use client';
import { Users } from 'lucide-react';
import PageHero from '../PageHero';
export default function HeroSection() {
  return <PageHero icon={Users} eyebrowEn="Our partners" eyebrowAr="شركاؤنا" titleEn="Meet our experienced leadership team" titleAr="تعرف على فريق القيادة ذو الخبرة لدينا" subEn="Partner-led engagements from professionals who know Qatar's regulatory landscape inside out." subAr="مهام بقيادة الشركاء من محترفين يعرفون المشهد التنظيمي في قطر جيداً." crumbEn="Our Partners" crumbAr="شركاؤنا" />;
}
