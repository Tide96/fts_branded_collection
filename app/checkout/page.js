"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const router = useRouter();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placing, setPlacing] = useState(false);

    const [form, setForm] = useState({
        fullname: "",
        email: "",
        phone: "",
        address: "",
        payment: "Cash on Delivery",
    });

    async function fetchCart() {
        const res = await fetch("/api/cart");
        const data = await res.json();

        setCart(Array.isArray(data) ? data : []);
        setLoading(false);
    }

    useEffect(() => {
        fetchCart();
    }, []);

    function onChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const grandTotal = cart.reduce(
        (sum, item) => sum + Number(item.total || 0),
        0
    );

    async function placeOrder(e) {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        setPlacing(true);

        const res = await fetch("/api/checkout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                customer: form,
                items: cart,
                total: grandTotal,
            }),
        });

        const data = await res.json();
        setPlacing(false);

        if (res.ok) {
            alert("Order placed successfully!");
            router.push("/products");
        } else {
            alert(data.error || "Checkout failed");
        }
    }

    if (loading) {
        return <div className="loading">Loading checkout...</div>;
    }

    return (
        <main className="checkout-page">
            <h1>Checkout</h1>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>

                    <Link href="/products" className="btn">
                        Back to Products
                    </Link>
                </div>
            ) : (
                <div className="checkout-layout">
                    <form onSubmit={placeOrder} className="checkout-form">
                        <h2>Shipping Information</h2>

                        <input
                            name="fullname"
                            placeholder="Full Name"
                            value={form.fullname}
                            onChange={onChange}
                            required
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={onChange}
                            required
                        />

                        <input
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={onChange}
                            required
                        />

                        <textarea
                            name="address"
                            placeholder="Delivery Address"
                            value={form.address}
                            onChange={onChange}
                            rows={5}
                            required
                        />

                        <h2>Payment Method</h2>

                        <select name="payment" value={form.payment} onChange={onChange}>
                            <option>Cash on Delivery</option>
                            <option>Bank Transfer</option>
                            <option>Mobile Pay</option>
                        </select>

                        <button disabled={placing}>
                            {placing ? "Placing Order..." : "Place Order"}
                        </button>
                    </form>

                    <div className="order-summary">
                        <h2>Order Summary</h2>

                        {cart.map((item) => (
                            <div className="summary-item" key={item.id}>
                                <img src={item.image} alt={item.name} />

                                <div>
                                    <h3>{item.name}</h3>
                                    <p>
                                        $ {Number(item.price || 0).toFixed(2)} × {item.quantity}
                                    </p>
                                    <p>$ {Number(item.total || 0).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}

                        <hr />

                        <h2>Grand Total: $ {grandTotal.toFixed(2)}</h2>
                    </div>
                </div>
            )}
        </main>
    );
}