"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function HeroBanner() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((c) => (c + 1) % HERO_SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const prev = () => setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    const next = () => setCurrent((c) => (c + 1) % HERO_SLIDES.length);

    return (
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl h-[220px] sm:h-[280px] md:h-[380px] lg:h-[460px] group">
            {HERO_SLIDES.map((slide, index) => (
                <div
                    key={slide.id}
                    className={cn(
                        "absolute inset-0 transition-opacity duration-700",
                        index === current ? "opacity-100" : "opacity-0 pointer-events-none"
                    )}
                >
                    {/* Background image */}
                    <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="100vw"
                    />

                    {/* Gradient overlay */}
                    <div className={cn(
                        "absolute inset-0 bg-gradient-to-r opacity-85",
                        slide.gradient
                    )} />

                    {/* Content */}
                    <div className="relative z-10 h-full flex items-center px-8 md:px-16">
                        <div className="max-w-lg animate-fade-in">
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium mb-3">
                                {slide.badge}
                            </span>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white font-display leading-tight mb-3">
                                {slide.title}
                            </h1>
                            <p className="text-sm md:text-base text-white/80 mb-6 max-w-sm">
                                {slide.subtitle}
                            </p>
                            <Link href={slide.ctaLink}>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="bg-white text-violet-800 hover:bg-violet-50 hover:shadow-xl hover:shadow-black/20 from-white to-white"
                                >
                                    {slide.cta}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation arrows */}
            <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Previous"
            >
                <ChevronLeft size={18} />
            </button>
            <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Next"
            >
                <ChevronRight size={18} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {HERO_SLIDES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            i === current ? "w-6 bg-white" : "w-2 bg-white/50"
                        )}
                        aria-label={`Slide ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
