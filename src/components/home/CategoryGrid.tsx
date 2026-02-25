import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

export function CategoryGrid() {
    return (
        <section className="py-8">
            <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl md:text-2xl font-bold text-slate-800 font-display">
                    Категории
                </h2>
                <Link
                    href="/categories"
                    className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors"
                >
                    Все категории <ArrowRight size={14} />
                </Link>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
                {CATEGORIES.map((cat) => (
                    <Link
                        key={cat.id}
                        href={`/products?category=${cat.slug}`}
                        className="group flex flex-col items-center gap-2 p-3 md:p-4 bg-white rounded-2xl hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 text-center"
                    >
                        <div
                            className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-2xl md:text-3xl"
                            style={{ backgroundColor: cat.color + "18" }}
                        >
                            {cat.icon}
                        </div>
                        <span className="text-[11px] md:text-xs font-medium text-slate-700 group-hover:text-violet-700 transition-colors leading-tight">
                            {cat.name}
                        </span>
                        <span className="hidden md:block text-[10px] text-slate-400">
                            {cat.count.toLocaleString()}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
