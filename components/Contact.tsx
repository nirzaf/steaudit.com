'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { PhoneCall } from 'lucide-react';
import { HiPhone, HiMail, HiLocationMarker, HiExternalLink, HiCheckCircle } from 'react-icons/hi';
import { supabase } from '../lib/supabase';
import type { ContactFormData } from '../types/contact';
import { toast } from 'react-hot-toast';
import { useLocale } from './LocaleProvider';
import PageHero from './PageHero';

export default function Contact() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const prefilled = searchParams.get('subject');
    if (prefilled) {
      setFormData((prev) => (prev.subject ? prev : { ...prev, subject: prefilled }));
    }
  }, [searchParams]);

  const quickSubjects = locale === 'ar'
    ? ['التدقيق الخارجي', 'الإقرارات الضريبية', 'مسك الدفاتر والمحاسبة', 'استشارات الأعمال']
    : ['External Audit', 'Tax Return & Filings', 'Bookkeeping & Accounting', 'Business Advisory'];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (formData.name.trim().length < 2) next.name = t('Please enter your name.', 'يرجى إدخال اسمك.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.');
    if (formData.subject.trim().length < 3) next.subject = t('Please add a subject.', 'يرجى إضافة موضوع.');
    if (formData.message.trim().length < 10) next.message = t('Please tell us a little more (10+ characters).', 'يرجى كتابة المزيد قليلاً (10 أحرف على الأقل).');
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    if (!supabase) {
      window.location.href =
        'mailto:info@steaudit.com?subject=' +
        encodeURIComponent(formData.subject) +
        '&body=' +
        encodeURIComponent(formData.message);
      return;
    }
    setIsSubmitting(true);

    try {
      const domain = window.location.hostname;
      const subjectWithDomain = `${formData.subject} (${domain})`;

      const { error } = await supabase
        .from('quadrate_contact_submissions')
        .insert([{
          ...formData,
          subject: subjectWithDomain
        }]);

      if (error) throw error;

      setSent(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error(locale === 'ar' ? 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.' : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact" className="relative bg-site-bg overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHero
        icon={PhoneCall}
        eyebrowEn="Contact Us"
        eyebrowAr="تواصل معنا"
        titleEn="Let’s talk about your business"
        titleAr="دعنا نتحدث عن أعمالك"
        subEn="Tell us about your audit, tax, or advisory needs and a partner will reply within one business day."
        subAr="أخبرنا عن احتياجاتك في التدقيق أو الضرائب أو الاستشارات وسيرد عليك أحد الشركاء خلال يوم عمل واحد."
        crumbEn="Contact"
        crumbAr="تواصل معنا"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Business Hours Card */}
        <div className="mb-10">
          <div className="card p-6 sm:p-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-brand-primary mb-6 text-center">
                {t('Business Hours', 'ساعات العمل')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-5 text-center">
                  <h3 className="font-semibold text-brand-primary mb-1.5">{t('Weekdays', 'أيام الأسبوع')}</h3>
                  <p className="text-sm text-slate-600">{t('Sunday – Thursday', 'الأحد – الخميس')}</p>
                  <p className="mt-1 text-brand-secondary font-semibold">{t('8:00 AM – 6:00 PM', '8:00 صباحاً – 6:00 مساءً')}</p>
                </div>
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-5 text-center">
                  <h3 className="font-semibold text-brand-primary mb-1.5">{t('Saturday', 'السبت')}</h3>
                  <p className="text-sm text-slate-600">{t('Weekend', 'نهاية الأسبوع')}</p>
                  <p className="mt-1 text-brand-secondary font-semibold">{t('9:00 AM – 3:00 PM', '9:00 صباحاً – 3:00 مساءً')}</p>
                </div>
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-5 text-center">
                  <h3 className="font-semibold text-brand-primary mb-1.5">{t('Friday', 'الجمعة')}</h3>
                  <p className="text-sm text-slate-600">{t('Weekend', 'نهاية الأسبوع')}</p>
                  <p className="mt-1 text-slate-500 font-semibold">{t('Closed', 'مغلق')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Cards & Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Phone Card */}
              <div className="card card-hover p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-secondary/10 rounded-xl shrink-0">
                    <HiPhone className="w-6 h-6 text-brand-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-primary mb-1.5">{t('Phone', 'هاتف')}</h3>
                    <div className="flex flex-col gap-1" dir="ltr">
                      <a
                        href="tel:+97450008194"
                        className="text-base font-medium text-slate-700 hover:text-brand-secondary hover:underline"
                      >
                        +974 5000 8194
                      </a>
                      <a
                        href="tel:+97450452725"
                        className="text-base font-medium text-slate-700 hover:text-brand-secondary hover:underline"
                      >
                        +974 5045 2725
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="card card-hover p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-secondary/10 rounded-xl shrink-0">
                    <HiMail className="w-6 h-6 text-brand-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-primary mb-1.5">{t('Email', 'البريد الإلكتروني')}</h3>
                    <a
                      href="mailto:info@steaudit.com"
                      className="text-base font-medium text-slate-700 hover:text-brand-secondary hover:underline break-all"
                    >
                      info@steaudit.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card p-6 sm:p-8">
              {sent ? (
                <div role="status" className="text-center py-10">
                  <HiCheckCircle className="mx-auto h-14 w-14 text-brand-accent" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-bold text-brand-primary">
                    {t('Message sent — thank you!', 'تم إرسال الرسالة — شكراً لك!')}
                  </h3>
                  <p className="mt-2 text-slate-600">
                    {t(
                      'Our team will reply within one business day. Need us sooner? Message us on WhatsApp.',
                      'سيرد فريقنا خلال يوم عمل واحد. هل تحتاجنا بشكل أسرع؟ راسلنا على واتساب.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn btn-secondary mt-6"
                  >
                    {t('Send another message', 'إرسال رسالة أخرى')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold text-brand-primary">
                      {t('Send us a message', 'أرسل لنا رسالة')}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {t('Choose a topic below or enter your own subject.', 'اختر موضوعاً أدناه أو اكتب موضوعك الخاص.')}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {quickSubjects.map((topic) => {
                        const active = formData.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, subject: topic }));
                              setErrors((prev) => ({ ...prev, subject: undefined }));
                            }}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-brand-secondary text-white border-brand-secondary'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-secondary/50 hover:text-brand-secondary'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-brand-primary/90">
                        {t('Name', 'الاسم')}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="field mt-1.5"
                        placeholder={t('Your name', 'اسمك')}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-brand-primary/90">
                        {t('Email', 'البريد الإلكتروني')}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="field mt-1.5"
                        placeholder={t('your@email.com', 'your@email.com')}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-brand-primary/90">
                      {t('Subject', 'الموضوع')}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      autoComplete="off"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="field mt-1.5"
                      placeholder={t('Subject of your message', 'موضوع رسالتك')}
                    />
                    {errors.subject && (
                      <p id="subject-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-brand-primary/90">
                      {t('Message', 'الرسالة')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="field mt-1.5"
                      placeholder={t('Tell us about your company, service needed, or target deadline...', 'أخبرنا عن شركتك، الخدمة المطلوبة، أو الموعد المستهدف...')}
                    />
                    {errors.message && (
                      <p id="message-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary w-full disabled:opacity-60 disabled:transform-none"
                  >
                    {isSubmitting ? t('Sending...', 'جاري الإرسال...') : t('Send Message', 'إرسال الرسالة')}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column - Map and Address */}
          <div className="lg:col-span-1">
            <div className="card overflow-hidden">
              <div className="aspect-video w-full bg-slate-100">
                <iframe
                  title={t('STE Audit Office Location — Global Business Center, Doha', 'موقع مكتب STE — مركز الأعمال العالمي، الدوحة')}
                  src="https://www.google.com/maps?q=25.279182,51.551842&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-secondary/10 rounded-xl shrink-0">
                    <HiLocationMarker className="w-6 h-6 text-brand-secondary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-primary mb-2">
                      {t('Global Business Center Office', 'مكتب مركز الأعمال العالمي')}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t('Global Business Center,', 'مركز الأعمال العالمي،')}<br />
                      {t('Corniche Road, 2nd Floor, Office 1,', 'طريق الكورنيش، الطابق الثاني، مكتب 1،')}<br />
                      {t('Doha, Qatar', 'الدوحة، قطر')}
                    </p>
                    <a
                      href="https://maps.google.com/?q=25.279182,51.551842"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-brand-secondary hover:text-brand-accent transition-colors"
                    >
                      <span>{t('View on Google Maps', 'عرض على خرائط جوجل')}</span>
                      <HiExternalLink aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
