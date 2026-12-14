
import React from "react";
import { categories } from "../data/products";

export default function CategoryFilter({
    category,
    setCategory,
    setShowWishlist
}) {
    return (
        <div className="category-row">
            {categories.map((item) => (
                <button
                    key={item}
                    className={`category-btn ${category === item ? "active" : ""
                        }`}
                    onClick={() => {
                        setCategory(item);
                        setShowWishlist(false);
                    }}
                >
                    {item}
                </button>
            ))}
        </div>
    );
}
