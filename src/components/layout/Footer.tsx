import Link from "next/link";
import { Instagram, Send, Youtube, Facebook, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
    buyers: [
        { label: "Как сделать заказ", href: "/help/how-to-order" },
        { label: "Оплата и рассрочка", href: "/help/payment" },
        { label: "Доставка", href: "/help/delivery" },
        { label: "Возврат товара", href: "/help/returns" },
        { label: "Бонусная программа", href: "/bonus" },
    ],
    sellers: [
        { label: "Стать продавцом", href: "/seller/register" },
        { label: "Кабинет продавца", href: "/seller/dashboard" },
        { label: "Условия сотрудничества", href: "/seller/terms" },
        { label: "Продвижение товаров", href: "/seller/advertising" },
    ],
    company: [
        { label: "О компании", href: "/about" },
        { label: "Новости", href: "/news" },
        { label: "Карьера", href: "/careers" },
        { label: "Пресс-центр", href: "/press" },
        { label: "Контакты", href: "/contact" },
    ],
};

const socials = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Send, href: "https://t.me", label: "Telegram" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
];

const paymentLogos = ["Click", "Payme", "Uzum", "Visa", "MC"];

export function Footer() {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 mt-16">
            {/* Main footer content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-purple-800 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-base">U</span>
                            </div>
                            <span className="text-2xl font-black text-white font-display">uzum</span>
                        </Link>
                        <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
                            Ваш надёжный маркетплейс в Узбекистане. Тысячи товаров с быстрой доставкой по всей стране.
                        </p>

                        {/* Contact */}
                        <div className="space-y-2 mb-6">
                            <a href="tel:+998781234567" className="flex items-center gap-2 text-sm hover:text-violet-400 transition-colors">
                                <Phone size={14} className="text-violet-400" />
                                +998 78 123-45-67
                            </a>
                            <a href="mailto:info@uzum.uz" className="flex items-center gap-2 text-sm hover:text-violet-400 transition-colors">
                                <Mail size={14} className="text-violet-400" />
                                info@uzum.uz
                            </a>
                            <div className="flex items-center gap-2 text-sm">
                                <MapPin size={14} className="text-violet-400 flex-shrink-0" />
                                Toshkent, Chilonzor tumani, 2-mavze
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="flex items-center gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-9 h-9 bg-slate-800 hover:bg-violet-700 rounded-lg flex items-center justify-center transition-colors"
                                >
                                    <s.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Покупателям</h4>
                        <ul className="space-y-2.5">
                            {footerLinks.buyers.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-sm hover:text-violet-400 transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Продавцам</h4>
                        <ul className="space-y-2.5">
                            {footerLinks.sellers.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-sm hover:text-violet-400 transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Компания</h4>
                        <ul className="space-y-2.5">
                            {footerLinks.company.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-sm hover:text-violet-400 transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Payment methods */}
                <div className="mt-10 pt-8 border-t border-slate-800">
                    <p className="text-xs text-slate-500 mb-3">Способы оплаты:</p>
                    <div className="flex flex-wrap gap-2">
                        {paymentLogos.map((p) => (
                            <div key={p} className="px-3 py-1.5 bg-slate-800 rounded-lg text-xs text-slate-300 font-medium border border-slate-700">
                                {p}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
                    <p className="text-xs text-slate-500">
                        © 2025 Uzum Market. Все права защищены.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="/privacy" className="text-xs text-slate-500 hover:text-slate-300">Конфиденциальность</Link>
                        <Link href="/terms" className="text-xs text-slate-500 hover:text-slate-300">Условия использования</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
