
const products = [
    {
        id: 1,
        name: "Floral Printed Kurta Set",
        brand: "Anouk",
        category: "Ethnic Wear",
        price: 899,
        oldPrice: 1999,
        rating: 4.5,
        discount: "55% OFF",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=700"
    },
    {
        id: 2,
        name: "Casual White Sneakers",
        brand: "Roadster",
        category: "Footwear",
        price: 1199,
        oldPrice: 2499,
        rating: 4.3,
        discount: "52% OFF",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 3,
        name: "Men's Casual Shirt",
        brand: "HIGHLANDER",
        category: "Men",
        price: 699,
        oldPrice: 1499,
        rating: 4.2,
        discount: "53% OFF",
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700"
    },
    {
        id: 4,
        name: "Women's Stylish Handbag",
        brand: "Lavie",
        category: "Accessories",
        price: 1499,
        oldPrice: 2999,
        rating: 4.6,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
    },
    {
        id: 5,
        name: "Classic Denim Jacket",
        brand: "Roadster",
        category: "Men",
        price: 1599,
        oldPrice: 3199,
        rating: 4.4,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
    },
    {
        id: 6,
        name: "Elegant Women's Dress",
        brand: "DressBerry",
        category: "Western Wear",
        price: 1299,
        oldPrice: 2599,
        rating: 4.5,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700"
    },
    {
        id: 7,
        name: "Sports Running Shoes",
        brand: "Nike",
        category: "Footwear",
        price: 2499,
        oldPrice: 4999,
        rating: 4.7,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 8,
        name: "Premium Sunglasses",
        brand: "Vogue",
        category: "Accessories",
        price: 999,
        oldPrice: 1999,
        rating: 4.1,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
    },
    {
        id: 9,
        name: "Men's Formal Blazer",
        brand: "Blackberrys",
        category: "Men",
        price: 2799,
        oldPrice: 5599,
        rating: 4.6,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
    },
    {
        id: 10,
        name: "Women's Fashion Top",
        brand: "Tokyo Talkies",
        category: "Western Wear",
        price: 599,
        oldPrice: 1199,
        rating: 4.2,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700"
    },
    {
        id: 11,
        name: "Leather Wrist Watch",
        brand: "Fossil",
        category: "Accessories",
        price: 1899,
        oldPrice: 3799,
        rating: 4.5,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
    },
    {
        id: 12,
        name: "Casual Backpack",
        brand: "Wildcraft",
        category: "Accessories",
        price: 1099,
        oldPrice: 2199,
        rating: 4.3,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    },
    {
        id: 101,
        name: "Women Floral Printed Kurta",
        category: "Women",
        price: 899,
        originalPrice: 1799,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
        rating: 4.5
    },
    {
        id: 102,
        name: "Women Casual Fashion Top",
        category: "Women",
        price: 599,
        originalPrice: 1199,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
        rating: 4.3
    },
    {
        id: 103,
        name: "Women Elegant Party Dress",
        category: "Women",
        price: 1499,
        originalPrice: 2999,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        rating: 4.7
    },
    {
        id: 104,
        name: "Women High Waist Jeans",
        category: "Women",
        price: 999,
        originalPrice: 1999,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
        rating: 4.4
    },
    {
        id: 105,
        name: "Women Summer Fashion Dress",
        category: "Women",
        price: 1199,
        originalPrice: 2399,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
        rating: 4.6
    },
    {
        id: 106,
        name: "Women Stylish Handbag",
        category: "Women",
        price: 799,
        originalPrice: 1599,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
        rating: 4.4
    },
    {
        id: 107,
        name: "Women Fashion Heels",
        category: "Women",
        price: 999,
        originalPrice: 1999,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
        rating: 4.5
    },
    {
        id: 108,
        name: "Women Casual Outfit",
        category: "Women",
        price: 1299,
        originalPrice: 2599,
        discount: "50% OFF",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
        rating: 4.6
    }
];

export const categories = [
    "All",
    "Men",
    "Ethnic Wear",
    "Western Wear",
    "Footwear",
    "Accessories"
];

export default products;
