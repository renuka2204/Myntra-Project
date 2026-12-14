
import React from "react";

export default function ProductCard({
    product,
    wishlist,
    toggleWishlist,
    addToBag
}) {
    return (
        <article className="product-card">
            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />

                <span className="discount">
                    {product.discount}
                </span>

                <button
                    className={`heart ${wishlist.includes(product.id) ? "selected" : ""
                        }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                >
                    {wishlist.includes(product.id) ? "♥" : "♡"}
                </button>
            </div>

            <div className="product-info">
                <div className="brand">{product.brand}</div>

                <div className="product-name">{product.name}</div>

                <div className="rating">
                    ★ {product.rating} | 1.2k
                </div>

                <div className="price">
                    ₹{product.price}
                    <span className="old-price">
                        ₹{product.oldPrice}
                    </span>
                    <span className="discount-text">
                        ({product.discount})
                    </span>
                </div>

                <button
                    className="add-btn"
                    onClick={() => addToBag(product)}
                >
                    ADD TO BAG
                </button>
            </div>
        </article>
    );
}
