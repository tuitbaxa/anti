export const CATEGORIES = [
    { id: "1", name: "Electronics", slug: "electronics", icon: "💻", color: "#7c3aed", count: 1240 },
    { id: "2", name: "Clothing", slug: "clothing", icon: "👕", color: "#ec4899", count: 3840 },
    { id: "3", name: "Home & Garden", slug: "home-garden", icon: "🏡", color: "#10b981", count: 920 },
    { id: "4", name: "Sports", slug: "sports", icon: "⚽", color: "#f59e0b", count: 680 },
    { id: "5", name: "Beauty", slug: "beauty", icon: "💄", color: "#ef4444", count: 1560 },
    { id: "6", name: "Books", slug: "books", icon: "📚", color: "#3b82f6", count: 2400 },
    { id: "7", name: "Toys", slug: "toys", icon: "🧸", color: "#f97316", count: 780 },
    { id: "8", name: "Automotive", slug: "automotive", icon: "🚗", color: "#6366f1", count: 340 },
];

export const MOCK_PRODUCTS = [
    {
        id: "1", name: "Samsung Galaxy A54 5G", slug: "samsung-galaxy-a54",
        price: 3_490_000, comparePrice: 4_200_000, rating: 4.7, reviewCount: 312,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
        badge: "Bestseller", shopName: "TechStore UZ", isNew: false,
    },
    {
        id: "2", name: "Apple AirPods Pro (2nd Gen)", slug: "airpods-pro-2",
        price: 2_850_000, comparePrice: 3_400_000, rating: 4.9, reviewCount: 876,
        image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&q=80",
        badge: "Top Rated", shopName: "iShop Tashkent", isNew: false,
    },
    {
        id: "3", name: "Nike Air Max 270", slug: "nike-air-max-270",
        price: 890_000, comparePrice: 1_200_000, rating: 4.5, reviewCount: 154,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
        badge: "Sale", shopName: "SportLand", isNew: false,
    },
    {
        id: "4", name: "Xiaomi Mi Robot Vacuum S10", slug: "mi-robot-vacuum",
        price: 1_990_000, comparePrice: null, rating: 4.6, reviewCount: 89,
        image: "https://images.unsplash.com/photo-1589894404892-7310b92ea7a2?w=400&q=80",
        badge: "New", shopName: "SmartHome UZ", isNew: true,
    },
    {
        id: "5", name: "Levi's 501 Original Jeans", slug: "levis-501-jeans",
        price: 650_000, comparePrice: 820_000, rating: 4.4, reviewCount: 423,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80",
        badge: null, shopName: "FashionHub", isNew: false,
    },
    {
        id: "6", name: "Sony WH-1000XM5 Headphones", slug: "sony-wh1000xm5",
        price: 3_200_000, comparePrice: 3_800_000, rating: 4.8, reviewCount: 567,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
        badge: "Popular", shopName: "AudioWorld", isNew: false,
    },
    {
        id: "7", name: "LEGO Technic Bugatti Chiron", slug: "lego-bugatti-chiron",
        price: 4_500_000, comparePrice: null, rating: 4.9, reviewCount: 234,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80",
        badge: "New", shopName: "ToyKingdom", isNew: true,
    },
    {
        id: "8", name: "Dyson V15 Detect Vacuum", slug: "dyson-v15-detect",
        price: 6_990_000, comparePrice: 7_800_000, rating: 4.7, reviewCount: 198,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
        badge: "Premium", shopName: "HomeAppliance", isNew: false,
    },
];

export const FLASH_SALE_PRODUCTS = MOCK_PRODUCTS.filter(p => p.comparePrice).map(p => ({
    ...p,
    discountPercent: Math.round(((p.comparePrice! - p.price) / p.comparePrice!) * 100),
}));

export const HERO_SLIDES = [
    {
        id: "1",
        title: "Распродажa Электроники",
        subtitle: "Скидки до 40% на смартфоны, ноутбуки и аксессуары",
        cta: "Посмотреть акции",
        ctaLink: "/products?category=electronics",
        badge: "🔥 Хит продаж",
        gradient: "from-violet-900 via-purple-700 to-indigo-600",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80",
    },
    {
        id: "2",
        title: "Весенняя Мода 2025",
        subtitle: "Новые коллекции от топовых брендов уже в наличии",
        cta: "В каталог одежды",
        ctaLink: "/products?category=clothing",
        badge: "✨ Новая коллекция",
        gradient: "from-pink-900 via-rose-700 to-purple-600",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    },
    {
        id: "3",
        title: "Спорт & Здоровье",
        subtitle: "Всё для активного образа жизни со скидкой до 30%",
        cta: "Купить сейчас",
        ctaLink: "/products?category=sports",
        badge: "💪 Спорт",
        gradient: "from-emerald-900 via-teal-700 to-purple-600",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    },
];

export const PROMO_BANNERS = [
    {
        id: "1", title: "Бесплатная доставка", subtitle: "При заказе от 200,000 so'm",
        icon: "🚚", color: "from-violet-500 to-purple-600", link: "/shipping",
    },
    {
        id: "2", title: "Официальная гарантия", subtitle: "На все товары в каталоге",
        icon: "🛡️", color: "from-blue-500 to-indigo-600", link: "/warranty",
    },
    {
        id: "3", title: "Возврат 14 дней", subtitle: "Без вопросов и лишних формальностей",
        icon: "↩️", color: "from-emerald-500 to-teal-600", link: "/returns",
    },
    {
        id: "4", title: "Оплата в рассрочку", subtitle: "0% через Click и Payme",
        icon: "💳", color: "from-orange-500 to-red-500", link: "/installment",
    },
];
