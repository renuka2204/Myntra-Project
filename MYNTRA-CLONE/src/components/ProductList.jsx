
import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({
    products,
    wishlist,
    toggleWishlist,
    addToBag
}) {
    if (products.length === 0) {
        return (
            <div className="empty">
                <h3>No products found</h3>
                <p>Try another search or category.</p>
            </div>
        );
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    wishlist={wishlist}
                    toggleWishlist={toggleWishlist}
                    addToBag={addToBag}
                />
            ))}
        </div>
    );
}
