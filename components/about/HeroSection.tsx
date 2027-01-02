'use client';
import { Info } from 'lucide-react';
import PageHero from '../PageHero';
export default function HeroSection() {
  return <PageHero icon={Info} eyebrowEn="About STE" eyebrowAr="من نحن" titleEn="A trusted audit partner in Qatar" titleAr="شريك تدقيق موثوق في قطر" subEn="Our journey of excellence in auditing and consultancy — transparent service delivery, agreed timetables, and cost-effective expertise." subAr="رحلتنا نحو التميز في التدقيق والاستشارات — تقديم خدمة شفافة، وجداول زمنية متفق عليها، وخبرة فعالة من حيث التكلفة." crumbEn="About Us" crumbAr="من نحن" />;
}
