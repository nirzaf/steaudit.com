'use client';

import Link from 'next/link';
import { useLocale } from './LocaleProvider';
import { Mail, Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/97450008194?text=' +
  encodeURIComponent('Hello, I have an enquiry for STE Audit.');
const MAPS_URL = 'https://maps.google.com/?q=25.279182,51.551842';

const Footer = () => {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  const quickLinks = [
    { name: t('Home', 'الرئيسية'), href: '/' },
    { name: t('About Us', 'من نحن'), href: '/about' },
    { name: t('Services', 'الخدمات'), href: '/services' },
    { name: t('Our Partners', 'شركاؤنا'), href: '/partners' },
    { name: t('Contact', 'تواصل معنا'), href: '/contact' },
  ];

  const services = [
    { name: t('External Audit', 'التدقيق الخارجي'), href: '/services#external-audit' },
    { name: t('Risk & Internal Controls', 'المخاطر والرقابة الداخلية'), href: '/services#risk-assessment-internal-controls' },
    { name: t('Tax Return & Filings', 'الإقرارات والتقديمات الضريبية'), href: '/services#tax-return-filings' },
    { name: t('Business Consulting', 'الاستشارات'), href: '/services#consulting' },
  ];

  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-8 border-t border-white/10" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-5">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-accent-alt to-brand-accent">
              STE Audit
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm">
              {t(
                'Salem Taleb Efaifa Auditing & Consulting — partner-led auditing, tax, accounting and business advisory in Doha, Qatar. Member of PrimeGlobal.',
                'سالم طالب عفيفة للتدقيق والاستشارات — خدمات تدقيق وضرائب ومحاسبة واستشارات أعمال بقيادة الشركاء في الدوحة، قطر. عضو في شبكة PrimeGlobal.'
              )}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25 hover:text-emerald-200 transition-colors text-xs font-semibold"
              >
                <MessageCircle size={15} aria-hidden="true" />
                {t('WhatsApp', 'واتساب')}
              </a>
              <a
                href="https://crm.steaudit.com/authentication/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition-colors text-xs font-semibold"
              >
                <span>{t('Client Portal', 'بوابة العملاء')}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-white mb-5 border-b border-brand-secondary/40 pb-2 inline-block">
              {t('Quick Links', 'روابط سريعة')}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    id={`footer-link-${link.href === '/' ? 'home' : link.href.substring(1)}`}
                    className="text-slate-300 hover:text-brand-accent-alt transition-all duration-200 flex items-center gap-2.5 py-0.5 text-sm hover:translate-x-1 rtl:hover:-translate-x-1"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-accent rounded-full shrink-0" aria-hidden="true" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-semibold text-white mb-5 border-b border-brand-secondary/40 pb-2 inline-block">
              {t('Our Services', 'خدماتنا')}
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    id={`footer-service-${service.href.split('#')[1]}`}
                    className="text-slate-300 hover:text-brand-accent-alt transition-all duration-200 flex items-center gap-2.5 py-0.5 text-sm hover:translate-x-1 rtl:hover:-translate-x-1"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-accent rounded-full shrink-0" aria-hidden="true" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-semibold text-white mb-5 border-b border-brand-secondary/40 pb-2 inline-block">
              {t('Contact Us', 'تواصل معنا')}
            </h4>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent-alt transition-colors leading-relaxed">
                  {t('Global Business Center, Corniche Road, 2nd Floor, Office 1, Doha, Qatar', 'مركز الأعمال العالمي، طريق الكورنيش، الطابق الثاني، مكتب 1، الدوحة، قطر')}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-1" dir="ltr">
                  <a href="tel:+97450008194" id="footer-contact-phone" className="hover:text-brand-accent-alt transition-colors">+974 5000 8194</a>
                  <a href="tel:+97450452725" className="hover:text-brand-accent-alt transition-colors">+974 5045 2725</a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent shrink-0" aria-hidden="true" />
                <a href="mailto:info@steaudit.com" id="footer-contact-email" className="hover:text-brand-accent-alt transition-colors">info@steaudit.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Salem Taleb Efaifa. {t('All Rights Reserved.', 'جميع الحقوق محفوظة.')}</p>
          <div className="flex items-center gap-1">
            <span>{t('Powered by', 'بدعم من')}</span>
            <a href="https://quadrate.lk" target="_blank" rel="noopener noreferrer" className="text-brand-accent-alt hover:text-white transition-colors font-medium">
              Quadrate Tech Solutions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
