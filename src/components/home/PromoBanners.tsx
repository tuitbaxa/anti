import Link from "next/link";
import { PROMO_BANNERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PromoBanners() {
    return (
        <section className="py-6">
            {/* Trust badges strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {PROMO_BANNERS.map((banner) => (
                    <Link
                        key={banner.id}
                        href={banner.link}
                        className={cn(
                            "group flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br text-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300",
                            banner.color
                        )}
                    >
                        <span className="text-3xl flex-shrink-0">{banner.icon}</span>
                        <div>
                            <p className="text-sm font-bold leading-snug">{banner.title}</p>
                            <p className="text-xs text-white/75 leading-tight">{banner.subtitle}</p>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Wide promotional banners */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                    href="/products?category=electronics"
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-6 md:p-8 hover:shadow-purple hover:-translate-y-0.5 transition-all duration-300 group"
                >
                    <div className="relative z-10">
                        <p className="text-white/70 text-sm mb-1">Только сегодня</p>
                        <h3 className="text-white text-xl md:text-2xl font-black font-display mb-2">
                            Электроника -30%
                        </h3>
                        <p className="text-white/70 text-sm mb-4">
                            Смартфоны, ноутбуки, гаджеты по специальным ценам
                        </p>
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-violet-700 text-sm font-bold rounded-xl group-hover:bg-violet-50 transition-colors">
                            Перейти →
                        </span>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full" />
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full" />
                    <span className="absolute right-8 bottom-8 text-7xl opacity-20">💻</span>
                </Link>

                <Link
                    href="/products?category=clothing"
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 p-6 md:p-8 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                >
                    <div className="relative z-10">
                        <p className="text-white/70 text-sm mb-1">Новая коллекция</p>
                        <h3 className="text-white text-xl md:text-2xl font-black font-display mb-2">
                            Одежда & Мода
                        </h3>
                        <p className="text-white/70 text-sm mb-4">
                            Тренды весенне-летнего сезона уже в продаже
                        </p>
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-rose-600 text-sm font-bold rounded-xl group-hover:bg-pink-50 transition-colors">
                            Смотреть →
                        </span>
                    </div>
                    <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full" />
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full" />
                    <span className="absolute right-8 bottom-8 text-7xl opacity-20">👗</span>
                </Link>
            </div>
        </section>
    );
}
