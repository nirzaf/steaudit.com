'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { HiPhone, HiMail, HiLocationMarker, HiExternalLink, HiCheckCircle } from 'react-icons/hi';
import { supabase } from '../lib/supabase';
import type { ContactFormData } from '../types/contact';
import { toast } from 'react-hot-toast';
import { useLocale } from './LocaleProvider';

export default function Contact() {
  const { locale, isRTL } = useLocale();
  const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [sent, setSent] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (formData.name.trim().length < 2) next.name = t('Please enter your name.', 'يرجى إدخال اسمك.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.');
    if (formData.subject.trim().length < 3) next.subject = t('Please add a subject.', 'يرجى إضافة موضوع.');
    if (formData.message.trim().length < 10) next.message = t('Please tell us a little more (10+ characters).', 'يرجى كتابة المزيد قليلاً (10 أحرف على الأقل).');
    setErrors(next);
    if (Object.keys(next).length) { document.getElementById(Object.keys(next)[0])?.focus(); return; }
    if (!supabase) {
      window.location.href = 'mailto:info@steaudit.com?subject=' + encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent(formData.message);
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
    <div id="contact" className="relative bg-white overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,32,74,0.03),transparent_40%)] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,32,74,0.03),transparent_40%)] pointer-events-none"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="eyebrow justify-center">{t('Contact', 'تواصل معنا')}</p>
          <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-brand-primary mb-4">
            {t('Get in Touch', 'تواصل معنا')}
          </h1>
          <p className="text-brand-primary/70 max-w-xl mx-auto">{t('Tell us about your business and a partner will reply within one business day.', 'أخبرنا عن عملك وسيرد عليك أحد الشركاء خلال يوم عمل واحد.')}</p>
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent"></div>
        </div>

        {/* Business Hours Card - Full Width */}
        <div className="mb-12">
          <div className="card card-hover p-6 sm:p-8">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-brand-primary mb-6 text-center">
                {t('Business Hours', 'ساعات العمل')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-brand-primary/5 rounded-lg p-6">
                  <div className="text-center">
                    <h4 className="font-medium text-brand-primary mb-3">{t('Weekdays', 'أيام الأسبوع')}</h4>
                    <p className="text-brand-primary/70">{t('Sunday - Thursday', 'الأحد - الخميس')}</p>
                    <p className="text-brand-primary font-medium">{t('8:00 AM - 6:00 PM', '8:00 صباحاً - 6:00 مساءً')}</p>
                  </div>
                </div>
                <div className="bg-brand-primary/5 rounded-lg p-6">
                  <div className="text-center">
                    <h4 className="font-medium text-brand-primary mb-3">{t('Saturday', 'السبت')}</h4>
                    <p className="text-brand-primary/70">{t('Weekend', 'نهاية الأسبوع')}</p>
                    <p className="text-brand-primary font-medium">{t('9:00 AM - 3:00 PM', '9:00 صباحاً - 3:00 مساءً')}</p>
                  </div>
                </div>
                <div className="bg-brand-primary/5 rounded-lg p-6">
                  <div className="text-center">
                    <h4 className="font-medium text-brand-primary mb-3">{t('Friday', 'الجمعة')}</h4>
                    <p className="text-brand-primary/70">{t('Weekend', 'نهاية الأسبوع')}</p>
                    <p className="text-brand-primary font-medium">{t('Closed', 'مغلق')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Cards */}
          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              {/* Phone Card */}
              <div className="card card-hover p-6">
                <div className="flex items-start gap-4 rtl:space-x-reverse">
                  <div className="p-3 bg-brand-primary/5 rounded-lg">
                    <HiPhone className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-brand-primary mb-1">{t('Phone', 'هاتف')}</h3>
                    <a 
                      href="tel:+97450008194" 
                      className="text-lg text-brand-primary/80 hover:text-brand-primary hover:underline"
                    >
                      +974 5000 8194
                    </a>
                    <a href="tel:+97450452725" className="block text-lg text-brand-primary/80 hover:text-brand-primary hover:underline">+974 5045 2725</a>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="card card-hover p-6">
                <div className="flex items-start gap-4 rtl:space-x-reverse">
                  <div className="p-3 bg-brand-primary/5 rounded-lg">
                    <HiMail className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-brand-primary mb-1">{t('Email', 'البريد الإلكتروني')}</h3>
                    <a 
                      href="mailto:info@steaudit.com" 
                      className="text-lg text-brand-primary/80 hover:text-brand-primary hover:underline"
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
                <HiCheckCircle className="mx-auto h-14 w-14 text-brand-accent" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold text-brand-primary">{t('Message sent — thank you!', 'تم إرسال الرسالة — شكراً لك!')}</h3>
                <p className="mt-2 text-brand-primary/70">{t('Our team will reply within one business day. Need us sooner? Message us on WhatsApp.', 'سيرد فريقنا خلال يوم عمل واحد. هل تحتاجنا بشكل أسرع؟ راسلنا على واتساب.')}</p>
                <button type="button" onClick={() => setSent(false)} className="btn btn-secondary mt-6">{t('Send another message', 'إرسال رسالة أخرى')}</button>
              </div>
            ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                    aria-describedby={errors.name ? "name-error" : undefined}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="field mt-1.5"
                    placeholder={t('Your name', 'اسمك')}
                  />
                  {errors.name && <p id="name-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errors.name}</p>}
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
                    aria-describedby={errors.email ? "email-error" : undefined}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="field mt-1.5"
                    placeholder={t('your@email.com', 'your@email.com')}
                  />
                  {errors.email && <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errors.email}</p>}
                </div>
              <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-brand-primary/90">{t('Subject', 'الموضوع')}</label>
                  <input
                    type="text"
                  id="subject"
                  name="subject"
                  autoComplete="off"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="field mt-1.5"
                  placeholder={t('Subject of your message', 'موضوع رسالتك')}
                />
                {errors.subject && <p id="subject-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-primary/90">{t('Message', 'الرسالة')}</label>
                <textarea
                    id="message"
                    name="message"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                    value={formData.message}
                    onChange={handleChange}
                  required
                  rows={4}
                  className="field mt-1.5"
                  placeholder={t('Your message', 'رسالتك')}
                ></textarea>
                {errors.message && <p id="message-error" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errors.message}</p>}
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
            <div className="space-y-6">
              {/* Map and Address Cards */}
              <div className="space-y-6">
                {/* Global Business Center Office */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 border border-brand-primary/10">
                  <div className="aspect-w-16 aspect-h-9">
                    <iframe 
                      src="https://www.google.com/maps?q=25.279182,51.551842&output=embed" 
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-t-lg"
                    ></iframe>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-4 rtl:space-x-reverse">
                      <div className="p-3 bg-brand-primary/5 rounded-lg flex-shrink-0">
                        <HiLocationMarker className="w-6 h-6 text-brand-primary" />
                      </div>
                      <div>
                    <h3 className="text-xl font-semibold text-brand-primary mb-2">{t('Global Business Center Office', 'مكتب مركز الأعمال العالمي')}</h3>
                    <p className="text-brand-primary/70 leading-relaxed">
                      {t('Global Business Center,', 'مركز الأعمال العالمي،')}<br />
                      {t('Corniche Road, 2nd Floor, Office 1,', 'طريق الكورنيش، الطابق الثاني، مكتب 1،')}<br />
                      {t('Doha, Qatar', 'الدوحة، قطر')}
                    </p>
                    <a 
                      href="https://maps.google.com/?q=25.279182,51.551842"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center mt-3 text-sm text-brand-primary/80 hover:text-brand-primary hover:underline"
                    >
                      {t('View on Google Maps', 'عرض على خرائط جوجل')} <HiExternalLink className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom fade effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent"></div>
    </div>
  );
}
