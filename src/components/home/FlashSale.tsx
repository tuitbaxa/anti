"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Clock } from "lucide-react";
import { FLASH_SALE_PRODUCTS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { DiscountBadge } from "@/components/ui/Badge";
import { useCartStore } from "@/lib/store/cartStore";

function useCountdown(targetHours: number) {
    const endTime = useRef(Date.now() + targetHours * 60 * 60 * 1000);
    const [remaining, setRemaining] = useState(endTime.current - Date.now());
    useEffect(() => {
        const id = setInterval(() => setRemaining(endTime.current - Date.now()), 1000);
        return () => clearInterval(id);
    }, []);
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    return { h, m, s };
}

function TimeUnit({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white font-bold text-lg tabular-nums">
                {String(value).padStart(2, "0")}
            </div>
            <span className="text-white/70 text-[10px] mt-0.5">{label}</span>
        </div>
    );
}

export function FlashSale() {
    const { h, m, s } = useCountdown(5);
    const { addItem, openCart } = useCartStore();

    return (
        <section className="py-6">
            <div className="bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 rounded-2xl md:rounded-3xl overflow-hidden">
                {/* Header */}
                <div className="px-5 md:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                            <Flame size={20} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg md:text-xl font-black text-white font-display leading-none">
                                🔥 Flash Sale
                            </h2>
                            <p className="text-white/70 text-xs">Успей купить по супер-цене</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Clock size={14} className="text-white/80" />
                        <span className="text-white/80 text-xs mr-1">Заканчивается через:</span>
                        <div className="flex items-center gap-1">
                            <TimeUnit value={h} label="ч" />
                            <span className="text-white/60 font-bold mb-3">:</span>
                            <TimeUnit value={m} label="мин" />
                            <span className="text-white/60 font-bold mb-3">:</span>
                            <TimeUnit value={s} label="сек" />
                        </div>
                    </div>

                    <Link
                        href="/flash-sale"
                        className="hidden md:flex items-center gap-1 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-white text-sm font-medium transition-colors"
                    >
                        Все акции <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Products scroll */}
                <div className="px-5 md:px-8 pb-5 overflow-x-auto scrollbar-hide">
                    <div className="flex gap-3" style={{ minWidth: "max-content" }}>
                        {FLASH_SALE_PRODUCTS.map((product) => (
                            <div
                                key={product.id}
                                className="w-40 md:w-48 bg-white rounded-xl overflow-hidden flex-shrink-0 hover:shadow-xl transition-shadow duration-300"
                            >
                                <Link href={`/products/${product.slug}`}>
                                    <div className="relative h-36 md:h-44 bg-slate-50">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover hover:scale-105 transition-transform duration-500"
                                            sizes="200px"
                                        />
                                        <DiscountBadge
                                            percent={product.discountPercent}
                                            className="absolute top-2 left-2"
                                        />
                                    </div>
                                </Link>
                                <div className="p-2.5">
                                    <p className="text-xs font-medium text-slate-800 line-clamp-2 mb-1.5 leading-snug">
                                        {product.name}
                                    </p>
                                    <p className="text-sm font-bold text-slate-900">{formatPrice(product.price)}</p>
                                    <p className="text-[11px] text-slate-400 line-through mb-2">
                                        {formatPrice(product.comparePrice!)}
                                    </p>
                                    <button
                                        onClick={() => { addItem({ id: product.id, name: product.name, price: product.price, image: product.image, shopName: product.shopName }); openCart(); }}
                                        className="w-full py-1.5 bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-400 hover:to-red-400 text-white text-xs font-semibold rounded-lg transition-all active:scale-95"
                                    >
                                        В корзину
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
