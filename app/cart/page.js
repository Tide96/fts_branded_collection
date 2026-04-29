"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CartPage() {
    const router = useRouter();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchCart() {
        const res = await fetch("/api/cart");
        const data = await res.json();

        setCart(Array.isArray(data) ? data : []);
        setLoading(false);
    }

    useEffect(() => {
        fetchCart();
    }, []);

    async function updateQuantity(id, quantity) {
        if (quantity < 1) return;

        await fetch(`/api/cart/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ quantity }),
        });

        fetchCart();
    }

    async function deleteCartItem(id) {
        await fetch(`/api/cart/${id}`, {
            method: "DELETE",
        });

        fetchCart();
    }

    const grandTotal = cart.reduce(
        (sum, item) => sum + Number(item.total || 0),
        0
    );

    if (loading) {
        return <div className="loading">Loading cart...</div>;
    }

    return (
        <main className="section">
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
                <div>
                    <p>Your cart is empty.</p>

                    <Link href="/products" className="btn">
                        Shop Now
                    </Link>
                </div>
            ) : (
                <>
                    <div className="cart-list">
                        {cart.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <img src={item.image} alt={item.name} />

                                <div>
                                    <h2>{item.name}</h2>
                                    <p>$ {Number(item.price || 0).toFixed(2)}</p>

                                    <div className="quantity">
                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity - 1)
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, item.quantity + 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <p>Total: $ {Number(item.total || 0).toFixed(2)}</p>

                                    <button
                                        onClick={() => deleteCartItem(item.id)}
                                        className="danger"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-box">
                        <h2>Grand Total: $ {grandTotal.toFixed(2)}</h2>

                        <button className="btn" onClick={() => router.push("/checkout")}>
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </main>
    );
}