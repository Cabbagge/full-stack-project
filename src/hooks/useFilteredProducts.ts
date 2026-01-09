import type { Product } from "../types/Product";

export default function useFilteredProducts(
    products: Product[],
    filteredText: string,
    inStockOnly: boolean): Product[] {

    return products.filter((product) => {
        if (
            filteredText &&
            !product.name.toLowerCase().includes(filteredText.toLowerCase())
        ) {
            return false;
        }

        if (inStockOnly && !product.stocked) {
            return false;
        }

        return true;
    });
}