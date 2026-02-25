import { cn } from "@/lib/utils";

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn(
                "rounded-lg skeleton",
                className
            )}
        />
    );
}

export function ProductCardSkeleton() {
    return (
        <div className="bg-white rounded-2xl p-3 shadow-card">
            <Skeleton className="aspect-square rounded-xl mb-3" />
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-3 w-1/2 mb-3" />
            <Skeleton className="h-5 w-2/3 mb-1" />
            <Skeleton className="h-3 w-1/3 mb-3" />
            <Skeleton className="h-9 w-full rounded-xl" />
        </div>
    );
}

export function CategorySkeleton() {
    return (
        <div className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2">
            <Skeleton className="w-14 h-14 rounded-xl" />
            <Skeleton className="h-3 w-16" />
        </div>
    );
}
