"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { cn, formatPrice, formatDiscount } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge, DiscountBadge } from "@/components/ui/Badge";
import { useCartStore } from "@/lib/store/cartStore";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    comparePrice?: number | null;
    image: string;
    rating: number;
    reviewCount: number;
    shopName: string;
    badge?: string | null;
    isNew?: boolean;
    slug: string;
    className?: string;
}

const badgeVariant = (badge: string) => {
    const map: Record<string, "sale" | "new" | "popular" | "premium" | "top" | "primary"> = {
        Sale: "sale", New: "new", Popular: "popular",
        Premium: "premium", "Top Rated": "top", Bestseller: "primary"
    };
    return map[badge] ?? "primary";
};

export function ProductCard({
    id, name, price, comparePrice, image, rating,
    reviewCount, shopName, badge, isNew, slug, className,
}: ProductCardProps) {
    const [wishlisted, setWishlisted] = useState(false);
    const [adding, setAdding] = useState(false);
    const { addItem, openCart } = useCartStore();

    const discount =
        comparePrice ? formatDiscount(comparePrice, price) : null;

    const handleAddToCart = async () => {
        setAdding(true);
        await new Promise((r) => setTimeout(r, 400));
        addItem({ id, name, price, image, shopName });
        setAdding(false);
        openCart();
    };

    return (
        <div
            className={cn(
                "group bg-white rounded-2xl p-3 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col",
                className
            )}
        >
            {/* Image */}
            <Link href={`/products/${slug}`} className="block">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-secondary mb-3">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    {/* Badges overlay */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {discount && <DiscountBadge percent={discount} />}
                        {badge && !isNew && <Badge variant={badgeVariant(badge)}>{badge}</Badge>}
                        {isNew && <Badge variant="new">New</Badge>}
                    </div>
                    {/* Wishlist */}
                    <button
                        onClick={(e) => { e.preventDefault(); setWishlisted((v) => !v); }}
                        className="absolute top-2 right-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-label="Add to wishlist"
                    >
                        <Heart
                            size={15}
                            className={wishlisted ? "fill-red-500 text-red-500" : "text-slate-400"}
                        />
                    </button>
                </div>
            </Link>

            {/* Info */}
            <div className="flex-1 flex flex-col">
                <p className="text-xs text-violet-500 font-medium mb-1 truncate">{shopName}</p>
                <Link href={`/products/${slug}`}>
                    <h3 className="text-slate-800 text-sm font-medium line-clamp-2 hover:text-violet-700 transition-colors mb-2 leading-snug">
                        {name}
                    </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                size={12}
                                className={
                                    star <= Math.round(rating)
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-slate-200"
                                }
                            />
                        ))}
                    </div>
                    <span className="text-xs text-slate-500">{rating}</span>
                    <span className="text-xs text-slate-400">({reviewCount})</span>
                </div>

                {/* Price */}
                <div className="mb-3">
                    <p className="text-base font-bold text-slate-900">{formatPrice(price)}</p>
                    {comparePrice && (
                        <p className="text-xs text-slate-400 line-through">{formatPrice(comparePrice)}</p>
                    )}
                </div>

                {/* Add to cart */}
                <Button
                    variant="primary"
                    size="sm"
                    className="w-full mt-auto"
                    onClick={handleAddToCart}
                    loading={adding}
                >
                    {!adding && <ShoppingCart size={14} />}
                    В корзину
                </Button>
            </div>
        </div>
    );
}
