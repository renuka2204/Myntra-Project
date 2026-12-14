
import React from "react";
import "../styles/Navbar.css";

export default function Navbar({
    search,
    setSearch,
    setCategory,
    setShowWishlist,
    setShowBag,
    bagCount,
    wishlistCount,
    scrollToProducts
}) {
    const navItems = [
        "Men",
        "Ethnic Wear",
        "Western Wear",
        "Footwear",
        "Accessories"
    ];

    return (
        <>
            <div className="top-strip">
                FLAT 50% OFF ON SELECTED STYLES |
                FREE SHIPPING ON ORDERS ABOVE ₹999
            </div>

            <header className="navbar">
                <div className="logo">
                    MYN<span>TRA</span>
                </div>

                <nav className="nav-links">
                    {navItems.map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                setCategory(item);
                                setShowWishlist(false);
                                scrollToProducts();
                            }}
                        >
                            {item.toUpperCase()}
                        </button>
                    ))}
                </nav>

                <div className="search-box">
                    <span>⌕</span>
                    <input
                        placeholder="Search products and brands"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setShowWishlist(false);
                        }}
                    />
                </div>

                <div className="nav-actions">
                    <button
                        className="action"
                        onClick={() => {
                            setShowWishlist((value) => !value);
                            setShowBag(false);
                            setCategory("All");
                            setSearch("");
                            scrollToProducts();
                        }}
                    >
                        <b>♡</b>
                        Wishlist
                        {wishlistCount > 0 && (
                            <span className="count">{wishlistCount}</span>
                        )}
                    </button>

                    <button
                        className="action"
                        onClick={() => setShowBag(true)}
                    >
                        <b>🛍️</b>
                        Bag
                        {bagCount > 0 && (
                            <span className="count">{bagCount}</span>
                        )}
                    </button>
                </div>
            </header>
        </>
    );
}
