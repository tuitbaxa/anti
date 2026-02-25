"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();

    // Lock body scroll when open
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    if (!isOpen) return null;

    const total = getTotalPrice();
    const itemCount = getTotalItems();

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <ShoppingCart size={20} className="text-violet-600" />
                        <h2 className="text-lg font-bold text-slate-800">
                            Корзина
                        </h2>
                        {itemCount > 0 && (
                            <span className="px-2 py-0.5 bg-violet-100 text-violet-700 text-xs font-bold rounded-full">
                                {itemCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={closeCart}
                        className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                            <div className="w-24 h-24 bg-violet-50 rounded-full flex items-center justify-center">
                                <ShoppingCart size={40} className="text-violet-300" />
                            </div>
                            <div>
                                <p className="text-slate-700 font-semibold mb-1">Корзина пуста</p>
                                <p className="text-slate-400 text-sm">Добавьте товары, чтобы оформить заказ</p>
                            </div>
                            <Button variant="primary" size="md" onClick={closeCart}>
                                Перейти в каталог
                            </Button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-3 bg-slate-50 rounded-xl p-3">
                                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-white">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                        sizes="64px"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-violet-500 font-medium truncate">{item.shopName}</p>
                                    <p className="text-sm font-medium text-slate-800 line-clamp-2 leading-snug mb-2">
                                        {item.name}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-bold text-slate-900">{formatPrice(item.price)}</p>
                                        {/* Quantity controls */}
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:border-violet-400 hover:text-violet-600 transition-colors"
                                            >
                                                <Minus size={11} />
                                            </button>
                                            <span className="w-8 text-center text-sm font-semibold tabular-nums">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:border-violet-400 hover:text-violet-600 transition-colors"
                                            >
                                                <Plus size={11} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="flex-shrink-0 w-7 h-7 rounded-lg hover:bg-red-50 hover:text-red-500 text-slate-400 flex items-center justify-center transition-colors"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer (only if items) */}
                {items.length > 0 && (
                    <div className="border-t border-slate-100 px-5 py-4 space-y-3">
                        {/* Promo code */}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Промокод"
                                className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
                            />
                            <Button variant="outline" size="sm">Применить</Button>
                        </div>

                        {/* Summary */}
                        <div className="flex items-center justify-between py-2 border-t border-slate-100">
                            <span className="text-slate-600">Итого:</span>
                            <span className="text-xl font-black text-slate-900">{formatPrice(total)}</span>
                        </div>

                        <Link href="/checkout" onClick={closeCart} className="block">
                            <Button variant="primary" size="lg" className="w-full">
                                Оформить заказ
                                <ArrowRight size={16} />
                            </Button>
                        </Link>
                        <p className="text-center text-xs text-slate-400">
                            Бесплатная доставка при заказе от 200 000 so'm
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
