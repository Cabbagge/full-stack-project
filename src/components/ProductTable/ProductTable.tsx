import type { JSX } from "react";
import type { Product } from "../../types/Product";
import ProductCategoryRow from "../ProductCategoryRow/ProductCategoryRow";
import ProductRow from "../ProductRow/ProductRow";

type ProductTableProps = {
    products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {

    const rows: JSX.Element[] = [];
    let lastCategory: string | null = null;

    products.forEach((product) => {
        if (product.category !== lastCategory) {
            rows.push(
                <ProductCategoryRow
                    key={product.category}
                    category={product.category}
                />
            );
        }

        rows.push(
            <ProductRow
                key={product.name}
                product={product}
            />
        );

        lastCategory = product.category;
    });

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {rows}
                </tbody>
            </table>
        </>
    )
}