"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { MOCK_PRODUCTS } from "@/lib/constants";

export function FeaturedProducts() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="py-8">
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-brand rounded-lg flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-display">
                        Популярные товары
                    </h2>
                </div>
                <Link
                    href="/products"
                    className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors"
                >
                    Смотреть все <ArrowRight size={14} />
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => (
                        <ProductCardSkeleton key={i} />
                    ))
                    : MOCK_PRODUCTS.map((product) => (
                        <ProductCard
                            key={product.id}
                            {...product}
                            comparePrice={product.comparePrice ?? undefined}
                            badge={product.badge ?? undefined}
                        />
                    ))}
            </div>
        </section>
    );
}
