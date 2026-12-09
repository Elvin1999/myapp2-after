export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    rating: number;
    stock: number;
    thumbnail: string;
    images: string[];
}

export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}