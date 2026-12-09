import "server-only";
import { ApiError, apiGet } from "./http";
import { Product, ProductsResponse } from "@/app/types/product";


export function getProducts(limit=12,skip=0){
    return apiGet<ProductsResponse>(
        `/products?limit=${limit}&skip=${skip}`
    )
}

export async function getProductById(
    id:string
):Promise<Product | null>{
    try{
        return await apiGet<Product>(
            `/products/${encodeURIComponent(id)}`
        )
    }
    catch(error){
        if(error instanceof ApiError && error.status===404){
            return null;
        }
        throw error;
    }
}

export function getCategories(){
    return apiGet<string[]>(
        `/products/category-list`
    )
}

export function searchProducts(query:string){
    return apiGet<ProductsResponse>(
        `/products/search?q=${encodeURIComponent(query)}`
    );
}

export function getProductsByCategory(category:string){
    return apiGet<ProductsResponse>(
        `/products/category/${encodeURIComponent(category)}`
    );
}
