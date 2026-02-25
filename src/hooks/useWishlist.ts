import { useState, useEffect, useCallback } from "react";

const KEY = "market_wishlist";

export type WishlistItem = {
    id: string;
    slug: string;
    name: string;
    price: number;
    img: string;
    badge: string | null;
    shop: string;
};

function readStorage(): WishlistItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? (JSON.parse(raw) as WishlistItem[]) : [];
    } catch {
        return [];
    }
}

function writeStorage(items: WishlistItem[]) {
    localStorage.setItem(KEY, JSON.stringify(items));
}

export function useWishlist() {
    const [items, setItems] = useState<WishlistItem[]>([]);

    // Load from localStorage on mount
    useEffect(() => {
        setItems(readStorage());
    }, []);

    const isWishlisted = useCallback(
        (id: string) => items.some(i => i.id === id),
        [items]
    );

    const add = useCallback((item: WishlistItem) => {
        setItems(prev => {
            if (prev.some(i => i.id === item.id)) return prev;
            const next = [...prev, item];
            writeStorage(next);
            return next;
        });
    }, []);

    const remove = useCallback((id: string) => {
        setItems(prev => {
            const next = prev.filter(i => i.id !== id);
            writeStorage(next);
            return next;
        });
    }, []);

    const toggle = useCallback((item: WishlistItem) => {
        setItems(prev => {
            const exists = prev.some(i => i.id === item.id);
            const next = exists ? prev.filter(i => i.id !== item.id) : [...prev, item];
            writeStorage(next);
            return next;
        });
    }, []);

    return { items, isWishlisted, add, remove, toggle, count: items.length };
}
