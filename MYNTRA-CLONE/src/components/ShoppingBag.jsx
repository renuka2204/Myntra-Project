
import React from "react";
import "../styles/ShoppingBag.css";

const formatPrice = (price) =>
    "₹" + price.toLocaleString("en-IN");

export default function ShoppingBag({
    bag,
    showBag,
    setShowBag,
    changeQuantity,
    removeFromBag,
    notify
}) {
    if (!showBag) return null;

    const bagCount = bag.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const total = bag.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const originalTotal = bag.reduce(
        (sum, item) => sum + item.oldPrice * item.quantity,
        0
    );

    return (
        <div
            className="overlay"
            onClick={() => setShowBag(false)}
        >
            <aside
                className="drawer"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="drawer-head">
                    <h2>Shopping Bag ({bagCount})</h2>

                    <button
                        className="close-btn"
                        onClick={() => setShowBag(false)}
                    >
                        ×
                    </button>
                </div>

                {bag.length === 0 ? (
                    <div className="empty">
                        <h3>Your bag is empty!</h3>
                        <p>Add some products to start shopping.</p>
                    </div>
                ) : (
                    <>
                        {bag.map((item) => (
                            <div className="bag-item" key={item.id}>
                                <img src={item.image} alt={item.name} />

                                <div className="bag-details">
                                    <h4>{item.brand}</h4>
                                    <p>{item.name}</p>
                                    <strong>{formatPrice(item.price)}</strong>

                                    <div className="quantity">
                                        <button
                                            onClick={() =>
                                                changeQuantity(item.id, -1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                changeQuantity(item.id, 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromBag(item.id)}
                                    >
                                        REMOVE
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="summary">
                            <h3>Price Details</h3>

                            <div className="summary-line">
                                <span>Total MRP</span>
                                <span>{formatPrice(originalTotal)}</span>
                            </div>

                            <div className="summary-line">
                                <span>Discount</span>
                                <span style={{ color: "green" }}>
                                    -{formatPrice(originalTotal - total)}
                                </span>
                            </div>

                            <div className="summary-line">
                                <span>Delivery</span>
                                <span style={{ color: "green" }}>FREE</span>
                            </div>

                            <div className="summary-line summary-total">
                                <span>Total Amount</span>
                                <span>{formatPrice(total)}</span>
                            </div>

                            <button
                                className="checkout"
                                onClick={() => {
                                    notify(
                                        "Checkout demo — no real payment is processed."
                                    );
                                    setShowBag(false);
                                }}
                            >
                                PLACE ORDER
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}
