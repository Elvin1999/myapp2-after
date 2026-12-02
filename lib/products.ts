export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    icon: string;
    description: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "MacBook Pro",
        price: 1999,
        category: "Laptop",
        icon: "💻",
        description: "Powerful laptop for professional developers.",
    },
    {
        id: 2,
        name: "iPhone",
        price: 999,
        category: "Smartphone",
        icon: "📱",
        description: "Modern smartphone with excellent performance.",
    },
    {
        id: 3,
        name: "AirPods Pro",
        price: 249,
        category: "Audio",
        icon: "🎧",
        description: "Wireless headphones with noise cancellation.",
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 399,
        category: "Accessories",
        icon: "⌚",
        description: "Track your daily activity and fitness.",
    },
    {
        id: 5,
        name: "Gaming Laptop",
        price: 1499,
        category: "Laptop",
        icon: "💻",
        description: "High-performance laptop for gaming and development.",
    },
    {
        id: 6,
        name: "Samsung Galaxy",
        price: 899,
        category: "Smartphone",
        icon: "📱",
        description: "Premium Android smartphone.",
    },
];

export function getProductById(id: string) {
    return products.find(
        product => String(product.id) === id
    );
}