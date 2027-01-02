'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLocale } from './LocaleProvider';

const PREFILLED_TEXT = encodeURIComponent('Hello, I have an enquiry for STE Audit.');

const CONTACTS = [
    {
        name: 'EM.Asleem',
        roleEn: 'Operations Manager',
        roleAr: 'مدير العمليات',
        displayNumber: '+974 5045 2725',
        href: `https://wa.me/97450452725?text=${PREFILLED_TEXT}`,
    },
    {
        name: 'Mohammed Aashikkhan',
        roleEn: 'Partner – Audit & Assurance',
        roleAr: 'شريك – التدقيق والتأكيد',
        displayNumber: '+974 5000 8194',
        href: `https://wa.me/97450008194?text=${PREFILLED_TEXT}`,
    },
];

function WhatsAppGlyph({ size = 28 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
        </svg>
    );
}

export default function WhatsAppChat() {
    const { locale } = useLocale();
    const t = (en: string, ar: string) => (locale === 'ar' ? ar : en);
    const [open, setOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const close = useCallback(() => {
        setOpen(false);
        buttonRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        const onClick = (e: MouseEvent) => {
            if (
                panelRef.current &&
                !panelRef.current.contains(e.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('mousedown', onClick);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('mousedown', onClick);
        };
    }, [open, close]);

    return (
        <div className="fixed bottom-5 end-5 z-[90] flex flex-col items-end gap-3">
            {open && (
                <div
                    ref={panelRef}
                    role="dialog"
                    aria-label={t('Chat with us on WhatsApp', 'تحدث معنا عبر واتساب')}
                    className="w-[calc(100vw-2.5rem)] max-w-[320px] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 animate-[waPopIn_0.25s_ease-out]"
                >
                    <style>{`@keyframes waPopIn{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}`}</style>
                    <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
                        <WhatsAppGlyph size={26} />
                        <div className="min-w-0 flex-1">
                            <p className="font-semibold leading-tight">
                                {t('Chat with us', 'تحدث معنا')}
                            </p>
                            <p className="text-xs text-white/80 leading-tight">
                                {t(
                                    'Choose who you would like to message',
                                    'اختر من تريد مراسلته'
                                )}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={close}
                            aria-label={t('Close WhatsApp chat', 'إغلاق محادثة واتساب')}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <X size={18} />
                        </button>
                    </div>
                    <ul className="divide-y divide-gray-100">
                        {CONTACTS.map((contact) => (
                            <li key={contact.href}>
                                <a
                                    href={contact.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={t(
                                        `Chat on WhatsApp with ${contact.name}, ${contact.roleEn}, ${contact.displayNumber}`,
                                        `تحدث عبر واتساب مع ${contact.name}، ${contact.roleAr}، ${contact.displayNumber}`
                                    )}
                                    className="flex items-center gap-3 px-4 py-3 transition hover:bg-[#f0faf4] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25d366]"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366]/15 text-[#128c7e]">
                                        <WhatsAppGlyph size={20} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate font-semibold text-gray-900">
                                            {contact.name}
                                        </span>
                                        <span className="block truncate text-sm text-gray-500">
                                            {t(contact.roleEn, contact.roleAr)}
                                        </span>
                                        <span
                                            className="block text-sm font-medium text-[#128c7e]"
                                            dir="ltr"
                                        >
                                            {contact.displayNumber}
                                        </span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={t('Chat with us on WhatsApp', 'تحدث معنا عبر واتساب')}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/25 transition hover:bg-[#1eb85a] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075e54] focus-visible:ring-offset-2"
            >
                {open ? <X size={26} /> : <WhatsAppGlyph size={30} />}
            </button>
        </div>
    );
}
