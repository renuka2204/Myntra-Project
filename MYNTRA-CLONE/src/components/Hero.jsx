
import React from "react";
import "../styles/Hero.css";

export default function Hero({ scrollToProducts }) {
    return (
        <section className="hero">
            <div className="hero-text">
                <small>FASHION SALE 2026</small>

                <h1>
                    Style that
                    <br />
                    speaks for you.
                </h1>

                <p>
                    Discover the latest fashion trends.
                    Refresh your wardrobe with styles you love.
                </p>

                <button
                    className="primary-btn"
                    onClick={scrollToProducts}
                >
                    SHOP NOW →
                </button>
            </div>

            <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1100"
                alt="Fashion shopping"
            />
        </section>
    );
}
