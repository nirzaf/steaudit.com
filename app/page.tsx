import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import AuditFilingBanner from '@/components/AuditFilingBanner';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import About from '@/components/About';
import MissionVision from '@/components/MissionVision';
import Performance from '@/components/Performance';
import PrimeGlobal from '@/components/PrimeGlobal';
import CrmMarketingSection from '@/components/CrmMarketingSection';
import { buildMetadata } from '@/lib/metadata';
import NewOfficeOpeningPopup from '@/components/NewOfficeOpeningPopup';
import { HowWeWork, FinalCta } from '@/components/HomeHighlights';

// Dynamically import heavy components with GSAP/Lottie animations
const ServicesShowcase = dynamic(() => import('@/components/ServicesShowcase'), {
    loading: () => (
        <div className="h-96 flex items-center justify-center">
            <div className="animate-pulse text-gray-400">Loading services...</div>
        </div>
    ),
});

export const metadata: Metadata = buildMetadata('home', '/');

export default function HomePage() {
    return (
        <div className="bg-site-bg">
            <NewOfficeOpeningPopup />
            <Hero />
            <HowWeWork />
            <AuditFilingBanner />
            <WhyChooseUs />
            <PrimeGlobal />
            <Performance />
            <ServicesShowcase />
            <Services />
            <CrmMarketingSection />
            <MissionVision />
            <About />
            <FinalCta />
        </div>
    );
}
