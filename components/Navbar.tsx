'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  Info,
  Users,
  Briefcase,
  PhoneCall
} from 'lucide-react';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';

const Navbar = () => {
  const { locale, isRTL, toggleLocale } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const navLinks = locale === 'ar'
    ? [
      { path: '/', label: 'الرئيسية', icon: Home },
      { path: '/about', label: 'من نحن', icon: Info },
      { path: '/partners', label: 'شركاؤنا', icon: Users },
      { path: '/services', label: 'الخدمات', icon: Briefcase },
      { path: '/contact', label: 'تواصل معنا', icon: PhoneCall }
    ]
    : [
      { path: '/', label: 'Home', icon: Home },
      { path: '/about', label: 'About Us', icon: Info },
      { path: '/partners', label: 'Our Partners', icon: Users },
      { path: '/services', label: 'Services', icon: Briefcase },
      { path: '/contact', label: 'Contact', icon: PhoneCall }
    ];

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        dir={isRTL ? 'rtl' : 'ltr'}
        aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-lg shadow-md border-slate-200/80'
            : 'bg-white/90 backdrop-blur-md shadow-sm border-slate-200/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-300 ${
              isScrolled ? 'h-16 lg:h-[4.5rem]' : 'h-20 lg:h-[5.5rem]'
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 group" aria-label={locale === 'ar' ? 'العودة إلى الرئيسية' : 'Go to homepage'}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="relative h-10 sm:h-11 lg:h-12 w-auto"
              >
                <Image
                  src="https://ik.imagekit.io/ri5cvrkrr/LOGO-.png?updatedAt=1732207359661"
                  alt="STE Audit Logo"
                  width={140}
                  height={56}
                  priority
                  className="h-10 sm:h-11 lg:h-12 w-auto transition-all duration-300"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  href={path}
                  className="relative group"
                  aria-current={isActive(path) ? 'page' : undefined}
                  id={`nav-link-${path === '/' ? 'home' : path.substring(1)}`}
                >
                  <div
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 ${
                      isActive(path)
                        ? 'text-brand-secondary bg-brand-secondary/10'
                        : 'text-brand-primary/75 hover:text-brand-secondary hover:bg-slate-100/80'
                    }`}
                  >
                    <Icon size={15} className="shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                  {isActive(path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-0.5 inset-x-2 h-0.5 rounded-full bg-gradient-to-r from-brand-secondary to-brand-accent"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                    />
                  )}
                </Link>
              ))}
              <Link
                href="/contact"
                className="btn btn-primary ms-3 !min-h-10 !px-5 !text-sm hidden lg:inline-flex"
              >
                {locale === 'ar' ? 'احجز استشارة' : 'Book a consultation'}
              </Link>
              <button
                type="button"
                onClick={toggleLocale}
                id="language-switcher-desktop"
                className="ms-2 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 text-brand-primary hover:bg-slate-200/80 transition-colors duration-200 font-semibold text-sm"
                aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                <span className="text-base leading-none" aria-hidden="true">{locale === 'ar' ? '🇬🇧' : '🇶🇦'}</span>
                <span>{locale === 'ar' ? 'EN' : 'AR'}</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                className="flex items-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-slate-100 text-brand-primary hover:bg-slate-200/80 transition-colors duration-200 font-semibold text-xs"
                aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                <span className="text-base leading-none" aria-hidden="true">{locale === 'ar' ? '🇬🇧' : '🇶🇦'}</span>
                <span>{locale === 'ar' ? 'EN' : 'AR'}</span>
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                className="focus:outline-none text-brand-primary/80 hover:text-brand-secondary min-h-[44px] min-w-[44px] p-2 rounded-lg hover:bg-slate-100 transition-colors duration-200 inline-flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? (locale === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (locale === 'ar' ? 'فتح القائمة' : 'Open menu')}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                id="mobile-menu"
                className="md:hidden overflow-hidden bg-white/98 backdrop-blur-lg shadow-xl rounded-b-2xl border-t border-slate-200/70"
              >
                <div className="px-2 pt-3 pb-5 space-y-1">
                  {navLinks.map(({ path, label, icon: Icon }, index) => (
                    <motion.div
                      key={path}
                      initial={{ opacity: 0, x: isRTL ? 16 : -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.2 }}
                    >
                      <Link
                        href={path}
                        id={`nav-link-mobile-${path === '/' ? 'home' : path.substring(1)}`}
                        aria-current={isActive(path) ? 'page' : undefined}
                        className={`flex items-center gap-3 py-3.5 px-4 text-sm font-semibold transition-all duration-200 rounded-xl ${
                          isActive(path)
                            ? 'text-white bg-gradient-to-r from-brand-secondary to-brand-accent shadow-md'
                            : 'text-brand-primary/80 hover:text-brand-secondary hover:bg-slate-100 active:scale-[0.99]'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon size={18} className="shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </Link>
                    </motion.div>
                  ))}
                  <div className="pt-3 px-1">
                    <Link
                      href="/contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="btn btn-primary w-full"
                    >
                      {locale === 'ar' ? 'احجز استشارة' : 'Book a consultation'}
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-20 lg:h-[5.5rem]" aria-hidden="true" />
    </>
  );
};

export default Navbar;
