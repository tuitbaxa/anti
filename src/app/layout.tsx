import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Uzum Market — Интернет-магазин Узбекистана",
    description: "Лучший маркетплейс Узбекистана. Тысячи товаров с быстрой доставкой.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru">
            <body>{children}</body>
        </html>
    );
}
