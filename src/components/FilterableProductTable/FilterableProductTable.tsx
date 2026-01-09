import { use, useState, type JSX } from "react";
import type { Product } from "../../types/Product";
import SearchBar from "../SearchBar/SearchBar";
import ProductTable from "../ProductTable/ProductTable";
import useFilteredProducts from "../../hooks/useFilteredProducts";

type FilterableProductTableProps = {
    products: Product[];
}


export default function FilterableProductTable({ products = [] }: FilterableProductTableProps) {

    const [filterText, setFilterText] = useState("");
    const [inStockOnly, setInStockOnly] = useState(false);

    const filteredProducts = useFilteredProducts(products, filterText, inStockOnly);

    return (
        <>
            <h1>Products</h1>
            <SearchBar filterText={filterText} inStockOnly={inStockOnly} onFilterTextChange={setFilterText} onInStockOnlyChange={setInStockOnly} />
            <ProductTable products={filteredProducts} />
        </>
    )
}