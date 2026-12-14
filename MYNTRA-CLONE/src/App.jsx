
// import React, { useMemo, useState, useEffect } from "react";

// const products = [
//   { id: 1, name: "Floral Printed Kurta Set", brand: "Anouk", category: "Ethnic Wear", price: 899, oldPrice: 1999, rating: 4.5, discount: "55% OFF", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=700" },
//   { id: 2, name: "Casual White Sneakers", brand: "Roadster", category: "Footwear", price: 1199, oldPrice: 2499, rating: 4.3, discount: "52% OFF", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
//   { id: 3, name: "Men's Casual Shirt", brand: "HIGHLANDER", category: "Men", price: 699, oldPrice: 1499, rating: 4.2, discount: "53% OFF", image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700" },
//   { id: 4, name: "Women's Stylish Handbag", brand: "Lavie", category: "Accessories", price: 1499, oldPrice: 2999, rating: 4.6, discount: "50% OFF", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700" },
//   { id: 5, name: "Classic Denim Jacket", brand: "Roadster", category: "Men", price: 1599, oldPrice: 3199, rating: 4.4, discount: "50% OFF", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700" },
//   { id: 6, name: "Elegant Women's Dress", brand: "DressBerry", category: "Western Wear", price: 1299, oldPrice: 2599, rating: 4.5, discount: "50% OFF", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700" },
//   { id: 7, name: "Sports Running Shoes", brand: "Nike", category: "Footwear", price: 2499, oldPrice: 4999, rating: 4.7, discount: "50% OFF", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
//   { id: 8, name: "Premium Sunglasses", brand: "Vogue", category: "Accessories", price: 999, oldPrice: 1999, rating: 4.1, discount: "50% OFF", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700" },
//   { id: 9, name: "Men's Formal Blazer", brand: "Blackberrys", category: "Men", price: 2799, oldPrice: 5599, rating: 4.6, discount: "50% OFF", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700" },
//   { id: 10, name: "Women's Fashion Top", brand: "Tokyo Talkies", category: "Western Wear", price: 599, oldPrice: 1199, rating: 4.2, discount: "50% OFF", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700" },
//   { id: 11, name: "Leather Wrist Watch", brand: "Fossil", category: "Accessories", price: 1899, oldPrice: 3799, rating: 4.5, discount: "50% OFF", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700" },
//   { id: 12, name: "Casual Backpack", brand: "Wildcraft", category: "Accessories", price: 1099, oldPrice: 2199, rating: 4.3, discount: "50% OFF", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
//   { id: 13, name: "Women's Ethnic Saree", brand: "Biba", category: "Ethnic Wear", price: 1599, oldPrice: 3199, rating: 4.6, discount: "50% OFF", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=700" },
//   { id: 14, name: "Men's Casual T-Shirt", brand: "Jack & Jones", category: "Men", price: 499, oldPrice: 999, rating: 4.2, discount: "50% OFF", image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700" },
//   { id: 15, name: "Women's Stylish Heels", brand: "Catwalk", category: "Footwear", price: 1299, oldPrice: 2599, rating: 4.5, discount: "50% OFF", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" }
// ];

// const categories = [
//   "All",
//   "Men",
//   "Ethnic Wear",
//   "Western Wear",
//   "Footwear",
//   "Accessories"
// ];

// const formatPrice = (price) =>
//   "₹" + price.toLocaleString("en-IN");

// export default function App() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [sort, setSort] = useState("featured");
//   const [bag, setBag] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const [showBag, setShowBag] = useState(false);
//   const [showWishlist, setShowWishlist] = useState(false);
//   const [toast, setToast] = useState("");

//   useEffect(() => {
//     if (!toast) return;

//     const timer = setTimeout(() => {
//       setToast("");
//     }, 2200);

//     return () => clearTimeout(timer);
//   }, [toast]);

//   const notify = (message) => {
//     setToast(message);
//   };

//   const scrollToProducts = () => {
//     document.getElementById("products")?.scrollIntoView({
//       behavior: "smooth"
//     });
//   };

//   const filteredProducts = useMemo(() => {
//     let result = products.filter((product) => {
//       const matchesCategory =
//         category === "All" || product.category === category;

//       const query = search.toLowerCase();

//       const matchesSearch =
//         product.name.toLowerCase().includes(query) ||
//         product.brand.toLowerCase().includes(query) ||
//         product.category.toLowerCase().includes(query);

//       const matchesWishlist =
//         !showWishlist || wishlist.includes(product.id);

//       return matchesCategory && matchesSearch && matchesWishlist;
//     });

//     if (sort === "low") {
//       result.sort((a, b) => a.price - b.price);
//     }

//     if (sort === "high") {
//       result.sort((a, b) => b.price - a.price);
//     }

//     if (sort === "rating") {
//       result.sort((a, b) => b.rating - a.rating);
//     }

//     return result;
//   }, [search, category, sort, showWishlist, wishlist]);

//   const addToBag = (product) => {
//     setBag((current) => {
//       const existing = current.find(
//         (item) => item.id === product.id
//       );

//       if (existing) {
//         return current.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...current, { ...product, quantity: 1 }];
//     });

//     notify("Added to Bag!");
//   };

//   const changeQuantity = (id, amount) => {
//     setBag((current) =>
//       current
//         .map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity + amount }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   const removeFromBag = (id) => {
//     setBag((current) =>
//       current.filter((item) => item.id !== id)
//     );

//     notify("Product removed");
//   };

//   const toggleWishlist = (id) => {
//     setWishlist((current) =>
//       current.includes(id)
//         ? current.filter((item) => item !== id)
//         : [...current, id]
//     );

//     notify(
//       wishlist.includes(id)
//         ? "Removed from Wishlist"
//         : "Added to Wishlist"
//     );
//   };

//   const bagCount = bag.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   const total = bag.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const originalTotal = bag.reduce(
//     (sum, item) => sum + item.oldPrice * item.quantity,
//     0
//   );

//   return (
//     <div className="app">

//       <style>{`
//         * {
//           box-sizing: border-box;
//           margin: 0;
//           padding: 0;
//         }

//         body {
//           font-family: Arial, Helvetica, sans-serif;
//           color: #282c3f;
//           background: white;
//         }

//         button, input, select {
//           font: inherit;
//         }

//         button {
//           cursor: pointer;
//         }

//         .top-strip {
//           background: #282c3f;
//           color: white;
//           text-align: center;
//           padding: 9px;
//           font-size: 12px;
//           letter-spacing: 1px;
//         }

//         .navbar {
//           min-height: 78px;
//           background: white;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 0 5%;
//           box-shadow: 0 2px 12px #00000012;
//           position: sticky;
//           top: 0;
//           z-index: 10;
//           gap: 22px;
//         }

//         .logo {
//           font-size: 29px;
//           font-weight: 900;
//           color: #ff3f6c;
//           letter-spacing: -2px;
//         }

//         .logo span {
//           color: #282c3f;
//         }

//         .nav-links {
//           display: flex;
//           gap: 23px;
//           align-items: center;
//           height: 100%;
//         }

//         .nav-links button {
//           border: 0;
//           background: none;
//           font-size: 12px;
//           font-weight: 800;
//           color: #282c3f;
//           height: 78px;
//           border-bottom: 3px solid transparent;
//         }

//         .nav-links button:hover {
//           border-color: #ff3f6c;
//           color: #ff3f6c;
//         }

//         .search-box {
//           display: flex;
//           align-items: center;
//           background: #f5f5f6;
//           padding: 12px 15px;
//           border-radius: 5px;
//           flex: 1;
//           max-width: 390px;
//         }

//         .search-box input {
//           border: 0;
//           outline: 0;
//           background: transparent;
//           width: 100%;
//           padding-left: 10px;
//           font-size: 13px;
//         }

//         .nav-actions {
//           display: flex;
//           gap: 18px;
//           align-items: center;
//         }

//         .action {
//           border: 0;
//           background: white;
//           color: #282c3f;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           font-size: 11px;
//           font-weight: 700;
//           position: relative;
//           gap: 3px;
//         }

//         .action b {
//           font-size: 19px;
//         }

//         .count {
//           position: absolute;
//           top: -7px;
//           right: -9px;
//           background: #ff3f6c;
//           color: white;
//           border-radius: 50%;
//           font-size: 10px;
//           padding: 3px 6px;
//         }

//         .hero {
//           margin: 24px auto;
//           width: 92%;
//           min-height: 330px;
//           border-radius: 5px;
//           overflow: hidden;
//           display: flex;
//           align-items: center;
//           background: linear-gradient(
//             90deg,
//             #ffe0e9 0%,
//             #fff0f4 48%,
//             #f7c7d5 100%
//           );
//           position: relative;
//         }

//         .hero-text {
//           padding: 45px 7%;
//           width: 55%;
//           z-index: 1;
//         }

//         .hero-text small {
//           color: #ff3f6c;
//           font-weight: 800;
//           letter-spacing: 3px;
//         }

//         .hero-text h1 {
//           font-size: clamp(34px, 5vw, 58px);
//           line-height: 1.08;
//           margin: 15px 0;
//         }

//         .hero-text p {
//           color: #555;
//           margin-bottom: 23px;
//           line-height: 1.6;
//         }

//         .primary-btn {
//           background: #ff3f6c;
//           border: 0;
//           color: white;
//           padding: 14px 25px;
//           border-radius: 3px;
//           font-weight: 800;
//           letter-spacing: 1px;
//         }

//         .primary-btn:hover {
//           background: #e72e5a;
//         }

//         .hero img {
//           position: absolute;
//           right: 0;
//           top: 0;
//           width: 48%;
//           height: 100%;
//           object-fit: cover;
//           object-position: center 35%;
//           mix-blend-mode: multiply;
//         }

//         .section {
//           width: 92%;
//           margin: 45px auto;
//         }

//         .section-title {
//           font-size: 24px;
//           letter-spacing: 2px;
//           margin-bottom: 22px;
//         }

//         .category-row {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 12px;
//           margin-bottom: 25px;
//         }

//         .category-btn {
//           padding: 11px 19px;
//           border: 1px solid #ddd;
//           border-radius: 25px;
//           background: white;
//           color: #444;
//           font-size: 13px;
//           font-weight: 700;
//         }

//         .category-btn.active,
//         .category-btn:hover {
//           background: #ff3f6c;
//           color: white;
//           border-color: #ff3f6c;
//         }

//         .toolbar {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 15px;
//           margin-bottom: 22px;
//           flex-wrap: wrap;
//         }

//         .toolbar p {
//           font-size: 13px;
//           color: #777;
//         }

//         .toolbar select {
//           border: 1px solid #ddd;
//           padding: 10px;
//           background: white;
//         }

//         .product-grid {
//           display: grid;
//           grid-template-columns: repeat(4, minmax(0, 1fr));
//           gap: 25px 17px;
//         }

//         .product-card {
//           background: white;
//           border: 1px solid #eee;
//           overflow: hidden;
//           transition: transform .2s, box-shadow .2s;
//           position: relative;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 8px 24px #00000012;
//         }

//         .product-image {
//           height: 275px;
//           position: relative;
//           background: #f5f5f5;
//         }

//         .product-image img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .discount {
//           position: absolute;
//           bottom: 12px;
//           left: 0;
//           background: white;
//           color: #ff3f6c;
//           padding: 6px 9px;
//           font-size: 11px;
//           font-weight: 800;
//         }

//         .heart {
//           position: absolute;
//           top: 12px;
//           right: 12px;
//           border: 0;
//           border-radius: 50%;
//           width: 34px;
//           height: 34px;
//           background: white;
//           font-size: 19px;
//           color: #777;
//         }

//         .heart.selected {
//           color: #ff3f6c;
//         }

//         .product-info {
//           padding: 13px;
//         }

//         .brand {
//           font-weight: 800;
//           font-size: 14px;
//           margin-bottom: 6px;
//         }

//         .product-name {
//           color: #777;
//           font-size: 13px;
//           margin-bottom: 9px;
//         }

//         .rating {
//           display: inline-block;
//           background: #e9f7ef;
//           padding: 4px 6px;
//           font-size: 11px;
//           margin-bottom: 9px;
//         }

//         .price {
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .old-price {
//           color: #999;
//           text-decoration: line-through;
//           font-weight: 400;
//           margin-left: 5px;
//         }

//         .discount-text {
//           color: #ff905a;
//           font-size: 11px;
//           margin-left: 5px;
//         }

//         .add-btn {
//           width: 100%;
//           padding: 11px;
//           background: white;
//           color: #ff3f6c;
//           border: 1px solid #ff3f6c;
//           font-weight: 800;
//           margin-top: 13px;
//         }

//         .add-btn:hover {
//           background: #ff3f6c;
//           color: white;
//         }

//         .empty {
//           text-align: center;
//           padding: 60px 15px;
//           color: #777;
//           grid-column: 1 / -1;
//         }

//         .empty h3 {
//           color: #282c3f;
//           margin-bottom: 10px;
//         }

//         .empty .primary-btn {
//           margin-top: 20px;
//         }

//         .benefits {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//           background: #fff5f7;
//           padding: 30px 5%;
//           text-align: center;
//         }

//         .benefits h3 {
//           font-size: 14px;
//           margin: 9px 0;
//         }

//         .benefits p {
//           color: #777;
//           font-size: 12px;
//         }

//         footer {
//           background: #fafafa;
//           padding: 35px 6%;
//           color: #777;
//           font-size: 12px;
//           line-height: 2;
//         }

//         footer strong {
//           color: #282c3f;
//         }

//         .overlay {
//           position: fixed;
//           inset: 0;
//           background: #0008;
//           z-index: 20;
//           display: flex;
//           justify-content: flex-end;
//         }

//         .drawer {
//           width: min(450px, 100%);
//           background: white;
//           height: 100%;
//           padding: 24px;
//           overflow-y: auto;
//         }

//         .drawer-head {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           border-bottom: 1px solid #eee;
//           padding-bottom: 18px;
//         }

//         .close-btn {
//           border: 0;
//           background: none;
//           font-size: 26px;
//         }

//         .bag-item {
//           display: flex;
//           gap: 14px;
//           padding: 18px 0;
//           border-bottom: 1px solid #eee;
//         }

//         .bag-item img {
//           width: 90px;
//           height: 110px;
//           object-fit: cover;
//         }

//         .bag-details {
//           flex: 1;
//         }

//         .bag-details h4 {
//           font-size: 13px;
//           margin-bottom: 7px;
//         }

//         .bag-details p {
//           color: #777;
//           font-size: 12px;
//           margin-bottom: 7px;
//         }

//         .quantity {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-top: 10px;
//         }

//         .quantity button {
//           width: 25px;
//           height: 25px;
//           border: 1px solid #ddd;
//           background: white;
//         }

//         .remove-btn {
//           border: 0;
//           background: none;
//           color: #ff3f6c;
//           font-size: 12px;
//           margin-top: 9px;
//         }

//         .summary {
//           margin-top: 22px;
//           border-top: 1px solid #ddd;
//           padding-top: 18px;
//         }

//         .summary-line {
//           display: flex;
//           justify-content: space-between;
//           margin: 12px 0;
//           font-size: 13px;
//         }

//         .summary-total {
//           font-size: 17px;
//           font-weight: 800;
//         }

//         .checkout {
//           width: 100%;
//           margin-top: 15px;
//           padding: 15px;
//           background: #ff3f6c;
//           color: white;
//           border: 0;
//           font-weight: 800;
//         }

//         .toast {
//           position: fixed;
//           bottom: 25px;
//           left: 50%;
//           transform: translateX(-50%);
//           background: #282c3f;
//           color: white;
//           padding: 13px 22px;
//           border-radius: 4px;
//           z-index: 40;
//           font-size: 13px;
//           box-shadow: 0 4px 15px #0003;
//         }

//         @media (max-width: 950px) {
//           .product-grid {
//             grid-template-columns: repeat(3, minmax(0, 1fr));
//           }

//           .nav-links {
//             gap: 12px;
//           }

//           .navbar {
//             padding: 0 3%;
//           }
//         }

//         @media (max-width: 650px) {
//           .navbar {
//             min-height: 70px;
//             flex-wrap: wrap;
//             padding: 13px 4%;
//             gap: 13px;
//           }

//           .logo {
//             font-size: 25px;
//           }

//           .nav-links {
//             order: 3;
//             width: 100%;
//             overflow-x: auto;
//             height: 30px;
//           }

//           .nav-links button {
//             white-space: nowrap;
//             height: 30px;
//           }

//           .search-box {
//             order: 4;
//             max-width: none;
//             flex-basis: 100%;
//           }

//           .nav-actions {
//             margin-left: auto;
//             gap: 13px;
//           }

//           .action {
//             font-size: 10px;
//           }

//           .hero {
//             min-height: 380px;
//             align-items: flex-start;
//           }

//           .hero-text {
//             width: 100%;
//             padding: 30px 7%;
//           }

//           .hero-text h1 {
//             font-size: 36px;
//           }

//           .hero img {
//             width: 100%;
//             height: 52%;
//             top: auto;
//             bottom: 0;
//             opacity: .65;
//           }

//           .section-title {
//             font-size: 19px;
//           }

//           .product-grid {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//             gap: 13px;
//           }

//           .product-image {
//             height: 210px;
//           }

//           .product-info {
//             padding: 10px;
//           }

//           .product-name {
//             font-size: 12px;
//             min-height: 28px;
//           }

//           .discount-text {
//             display: block;
//             margin: 5px 0 0;
//           }

//           .benefits {
//             grid-template-columns: 1fr;
//           }
//         }
//       `}</style>

//       {/* Top offer strip */}
//       <div className="top-strip">
//         FLAT 50% OFF ON SELECTED STYLES | FREE SHIPPING ON ORDERS ABOVE ₹999
//       </div>

//       {/* Navigation */}
//       <header className="navbar">

//         <div className="logo">
//           MYN<span>TRA</span>
//         </div>

//         <nav className="nav-links">
//           {["Men", "Ethnic Wear", "Western Wear", "Footwear", "Accessories"].map((item) => (
//             <button
//               key={item}
//               onClick={() => {
//                 setCategory(item);
//                 setShowWishlist(false);
//                 scrollToProducts();
//               }}
//             >
//               {item.toUpperCase()}
//             </button>
//           ))}
//         </nav>

//         <div className="search-box">
//           <span>⌕</span>
//           <input
//             placeholder="Search for products, brands and more"
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setShowWishlist(false);
//             }}
//           />
//         </div>

//         <div className="nav-actions">

//           <button
//             className="action"
//             onClick={() => {
//               setShowWishlist(!showWishlist);
//               setShowBag(false);
//               setCategory("All");
//               setSearch("");
//               scrollToProducts();
//             }}
//           >
//             <b>♡</b>
//             Wishlist
//             {wishlist.length > 0 && (
//               <span className="count">{wishlist.length}</span>
//             )}
//           </button>

//           <button
//             className="action"
//             onClick={() => {
//               setShowBag(true);
//             }}
//           >
//             <b>🛍️</b>
//             Bag
//             {bagCount > 0 && (
//               <span className="count">{bagCount}</span>
//             )}
//           </button>

//         </div>
//       </header>

//       {/* Hero banner */}
//       <section className="hero">

//         <div className="hero-text">
//           <small>FASHION SALE 2026</small>

//           <h1>
//             Style that<br />
//             speaks for you.
//           </h1>

//           <p>
//             Discover the latest fashion trends.
//             Refresh your wardrobe with styles you love.
//           </p>

//           <button
//             className="primary-btn"
//             onClick={scrollToProducts}
//           >
//             SHOP NOW →
//           </button>
//         </div>

//         <img
//           src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1100"
//           alt="Fashion shopping"
//         />

//       </section>

//       {/* Products section */}
//       <main id="products" className="section">

//         <h2 className="section-title">
//           {showWishlist ? "MY WISHLIST" : "TRENDING PRODUCTS"}
//         </h2>

//         {/* Categories */}
//         <div className="category-row">

//           {categories.map((item) => (
//             <button
//               key={item}
//               className={`category-btn ${category === item ? "active" : ""}`}
//               onClick={() => {
//                 setCategory(item);
//                 setShowWishlist(false);
//               }}
//             >
//               {item}
//             </button>
//           ))}

//         </div>

//         {/* Sorting */}
//         <div className="toolbar">

//           <p>
//             {filteredProducts.length} products found
//           </p>

//           <select
//             value={sort}
//             onChange={(e) => setSort(e.target.value)}
//           >
//             <option value="featured">Sort: Recommended</option>
//             <option value="low">Price: Low to High</option>
//             <option value="high">Price: High to Low</option>
//             <option value="rating">Customer Rating</option>
//           </select>

//         </div>

//         {/* Product grid */}
//         <div className="product-grid">

//           {filteredProducts.length === 0 ? (

//             <div className="empty">
//               <h3>No products found</h3>
//               <p>Try another search or category.</p>

//               <button
//                 className="primary-btn"
//                 onClick={() => {
//                   setSearch("");
//                   setCategory("All");
//                   setShowWishlist(false);
//                 }}
//               >
//                 Show All Products
//               </button>
//             </div>

//           ) : (

//             filteredProducts.map((product) => (

//               <article className="product-card" key={product.id}>

//                 <div className="product-image">

//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     loading="lazy"
//                   />

//                   <span className="discount">
//                     {product.discount}
//                   </span>

//                   <button
//                     className={`heart ${wishlist.includes(product.id) ? "selected" : ""}`}
//                     onClick={() => toggleWishlist(product.id)}
//                     aria-label="Toggle wishlist"
//                   >
//                     {wishlist.includes(product.id) ? "♥" : "♡"}
//                   </button>

//                 </div>

//                 <div className="product-info">

//                   <div className="brand">
//                     {product.brand}
//                   </div>

//                   <div className="product-name">
//                     {product.name}
//                   </div>

//                   <div className="rating">
//                     ★ {product.rating} | 1.2k
//                   </div>

//                   <div className="price">
//                     {formatPrice(product.price)}

//                     <span className="old-price">
//                       {formatPrice(product.oldPrice)}
//                     </span>

//                     <span className="discount-text">
//                       ({product.discount})
//                     </span>
//                   </div>

//                   <button
//                     className="add-btn"
//                     onClick={() => addToBag(product)}
//                   >
//                     ADD TO BAG
//                   </button>

//                 </div>

//               </article>

//             ))

//           )}

//         </div>
//       </main>

//       {/* Benefits */}
//       <section className="benefits">

//         <div>
//           <div style={{ fontSize: 28 }}>🚚</div>
//           <h3>FREE SHIPPING</h3>
//           <p>On orders above ₹999</p>
//         </div>

//         <div>
//           <div style={{ fontSize: 28 }}>↩️</div>
//           <h3>EASY RETURNS</h3>
//           <p>Simple return experience</p>
//         </div>

//         <div>
//           <div style={{ fontSize: 28 }}>🔒</div>
//           <h3>SECURE PAYMENT</h3>
//           <p>Safe shopping experience</p>
//         </div>

//       </section>

//       {/* Footer */}
//       <footer>

//         <strong>MYNTRA STYLE STORE</strong>

//         <p>
//           Fashion for everyone. Find your style and shop your favourite looks.
//         </p>

//         <p>
//           About Us | Contact Us | Terms & Conditions | Privacy Policy
//         </p>

//         <p>
//           © 2026 Myntra Style Store — Educational demo project.
//         </p>

//       </footer>

//       {/* Shopping bag drawer */}
//       {showBag && (

//         <div
//           className="overlay"
//           onClick={() => setShowBag(false)}
//         >

//           <aside
//             className="drawer"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <div className="drawer-head">

//               <h2>
//                 Shopping Bag ({bagCount})
//               </h2>

//               <button
//                 className="close-btn"
//                 onClick={() => setShowBag(false)}
//               >
//                 ×
//               </button>

//             </div>

//             {bag.length === 0 ? (

//               <div className="empty">
//                 <h3>Your bag is empty!</h3>
//                 <p>Add some products to start shopping.</p>
//               </div>

//             ) : (

//               <>

//                 {bag.map((item) => (

//                   <div className="bag-item" key={item.id}>

//                     <img
//                       src={item.image}
//                       alt={item.name}
//                     />

//                     <div className="bag-details">

//                       <h4>{item.brand}</h4>

//                       <p>{item.name}</p>

//                       <strong>
//                         {formatPrice(item.price)}
//                       </strong>

//                       <div className="quantity">

//                         <button
//                           onClick={() => changeQuantity(item.id, -1)}
//                         >
//                           −
//                         </button>

//                         <span>{item.quantity}</span>

//                         <button
//                           onClick={() => changeQuantity(item.id, 1)}
//                         >
//                           +
//                         </button>

//                       </div>

//                       <button
//                         className="remove-btn"
//                         onClick={() => removeFromBag(item.id)}
//                       >
//                         REMOVE
//                       </button>

//                     </div>

//                   </div>

//                 ))}

//                 {/* Price summary */}
//                 <div className="summary">

//                   <h3>Price Details</h3>

//                   <div className="summary-line">
//                     <span>Total MRP</span>
//                     <span>{formatPrice(originalTotal)}</span>
//                   </div>

//                   <div className="summary-line">
//                     <span>Discount</span>
//                     <span style={{ color: "green" }}>
//                       -{formatPrice(originalTotal - total)}
//                     </span>
//                   </div>

//                   <div className="summary-line">
//                     <span>Delivery</span>
//                     <span style={{ color: "green" }}>FREE</span>
//                   </div>

//                   <div className="summary-line summary-total">
//                     <span>Total Amount</span>
//                     <span>{formatPrice(total)}</span>
//                   </div>

//                   <button
//                     className="checkout"
//                     onClick={() => {
//                       notify("Checkout demo — no real payment is processed.");
//                       setShowBag(false);
//                     }}
//                   >
//                     PLACE ORDER
//                   </button>

//                 </div>

//               </>

//             )}

//           </aside>

//         </div>

//       )}

//       {/* Notification */}
//       {toast && (
//         <div className="toast">
//           {toast}
//         </div>
//       )}

//     </div>
//   );
// }



//2nd code snippet


import React, { useState, useMemo, useEffect } from "react";

import products from "./data/products";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import ShoppingBag from "./components/ShoppingBag";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import "./styles/global.css";
import "./styles/Products.css";
import "./styles/Footer.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const [bag, setBag] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [showBag, setShowBag] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast]);

  const notify = (message) => setToast(message);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const query = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesWishlist =
        !showWishlist || wishlist.includes(product.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesWishlist
      );
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort, showWishlist, wishlist]);

  const addToBag = (product) => {
    setBag((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    notify("Added to Bag!");
  };

  const changeQuantity = (id, amount) => {
    setBag((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBag = (id) => {
    setBag((current) =>
      current.filter((item) => item.id !== id)
    );

    notify("Product removed");
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );

    notify(
      wishlist.includes(id)
        ? "Removed from Wishlist"
        : "Added to Wishlist"
    );
  };

  const bagCount = bag.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="app">

      <Navbar
        search={search}
        setSearch={setSearch}
        setCategory={setCategory}
        setShowWishlist={setShowWishlist}
        setShowBag={setShowBag}
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        scrollToProducts={scrollToProducts}
      />

      <Hero scrollToProducts={scrollToProducts} />

      <main id="products" className="section">

        <h2 className="section-title">
          {showWishlist ? "MY WISHLIST" : "TRENDING PRODUCTS"}
        </h2>

        <CategoryFilter
          category={category}
          setCategory={setCategory}
          setShowWishlist={setShowWishlist}
        />

        <div className="toolbar">
          <p>{filteredProducts.length} products found</p>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Sort: Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty">
            <h3>No products found</h3>
            <p>Try another search or category.</p>

            <button
              className="primary-btn"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setShowWishlist(false);
              }}
            >
              Show All Products
            </button>
          </div>
        ) : (
          <ProductList
            products={filteredProducts}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToBag={addToBag}
          />
        )}

      </main>

      <Benefits />

      <Footer />

      <ShoppingBag
        bag={bag}
        showBag={showBag}
        setShowBag={setShowBag}
        changeQuantity={changeQuantity}
        removeFromBag={removeFromBag}
        notify={notify}
      />

      <Toast message={toast} />

    </div>
  );
}
