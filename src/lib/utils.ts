import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency = "UZS"): string {
    if (currency === "UZS") {
        return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
    }
    return new Intl.NumberFormat("uz-UZ", {
        style: "currency",
        currency,
    }).format(price);
}

export function formatDiscount(original: number, sale: number): number {
    return Math.round(((original - sale) / original) * 100);
}

export function truncate(str: string, length: number): string {
    return str.length > length ? str.slice(0, length) + "..." : str;
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/--+/g, "-")
        .trim();
}

export function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
