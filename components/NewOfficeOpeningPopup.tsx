'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X, MapPin } from 'lucide-react';
import { useLocale } from './LocaleProvider';

/**
 * New office opening announcement popup.
 * Shown on the homepage until the end of 16 January 2027 (Asia/Qatar),
 * then automatically stops appearing. Dismissal is remembered per browser.
 */
const ANNOUNCEMENT_END = new Date('2027-01-16T23:59:59+03:00').getTime();
const STORAGE_KEY = 'ste-new-office-opening-2027-dismissed';
export const NEW_OFFICE_MAPS_URL = 'https://maps.google.com/?q=25.279182,51.551842';

export default function NewOfficeOpeningPopup() {
    const { locale } = useLocale();
    const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
    const [open, setOpen] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);

    const dismiss = useCallback(() => {
        setOpen(false);
        try {
            localStorage.setItem(STORAGE_KEY, '1');
        } catch {
            /* storage unavailable — popup simply closes for this view */
        }
    }, []);

    useEffect(() => {
        if (Date.now() > ANNOUNCEMENT_END) return;
        try {
            if (localStorage.getItem(STORAGE_KEY)) return;
        } catch {
            /* ignore */
        }
        const timer = window.setTimeout(() => setOpen(true), 900);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') dismiss();
            if (e.key === 'Tab' && dialogRef.current) {
                const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled])'
                );
                if (!focusable.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKey);
        };
    }, [open, dismiss]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
            onClick={dismiss}
            role="presentation"
        >
            <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes popIn{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}`}</style>
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={t(
                    'New office opening ceremony — 3 January 2027, 7:30 AM, Global Business Center, Corniche Road, 2nd Floor, Office 1, Doha, Qatar',
                    'حفل افتتاح المكتب الجديد — 3 يناير 2027، 7:30 صباحاً، مركز الأعمال العالمي، طريق الكورنيش، الطابق الثاني، مكتب 1، الدوحة، قطر'
                )}
                className="relative w-full max-w-[420px] max-h-[92dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl animate-[popIn_0.35s_ease-out]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={dismiss}
                    aria-label={t('Close announcement', 'إغلاق الإعلان')}
                    className="absolute top-3 end-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <X size={20} />
                </button>
                <Image
                    src="/assets/images/new-office-opening-2027.jpg"
                    alt={t(
                        'STE Salem Taleb Efaifa Auditing and Consulting — New Office Opening Ceremony, 3 January 2027 at 7:30 AM, Global Business Center, Corniche Road, 2nd Floor, Office 1. We look forward to welcoming you!',
                        'STE سالم طالب عفيفة للتدقيق والاستشارات — حفل افتتاح المكتب الجديد، 3 يناير 2027 الساعة 7:30 صباحاً، مركز الأعمال العالمي، طريق الكورنيش، الطابق الثاني، مكتب 1. نتطلع إلى الترحيب بكم!'
                    )}
                    width={900}
                    height={1350}
                    priority
                    className="h-auto w-full"
                />
                <div className="flex flex-col gap-2 p-4 sm:flex-row">
                    <a
                        href={NEW_OFFICE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0b3b66] px-4 py-3 font-semibold text-white transition hover:bg-[#0e4d85] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
                    >
                        <MapPin size={18} />
                        {t('Get Directions', 'احصل على الاتجاهات')}
                    </a>
                    <button
                        type="button"
                        onClick={dismiss}
                        className="flex-1 rounded-xl border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b3b66]"
                    >
                        {t('Close', 'إغلاق')}
                    </button>
                </div>
            </div>
        </div>
    );
}
