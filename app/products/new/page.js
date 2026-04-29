"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProductPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        name: "",
        category: "",
        price: "",
        image: "",
        description: "",
        rating: "",
        stock: "",
    });

    const [saving, setSaving] = useState(false);

    function onChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function onSubmit(e) {
        e.preventDefault();
        setSaving(true);

        const res = await fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...form,
                price: Number(form.price),
                rating: Number(form.rating || 0),
                stock: Number(form.stock || 0),
            }),
        });

        const data = await res.json();
        setSaving(false);

        if (res.ok) {
            router.push(`/products/${data.id}`);
        } else {
            alert(data.error || "Create failed");
        }
    }

    return (
        <main className="form-page">
            <h1>Create New Product</h1>

            <form onSubmit={onSubmit} className="form">
                <input name="name" placeholder="Product name" value={form.name} onChange={onChange} required />
                <input name="category" placeholder="Category" value={form.category} onChange={onChange} required />
                <input name="price" placeholder="Price" value={form.price} onChange={onChange} required />
                <input name="image" placeholder="Image URL" value={form.image} onChange={onChange} required />
                <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} />
                <input name="rating" placeholder="Rating" value={form.rating} onChange={onChange} />
                <input name="stock" placeholder="Stock" value={form.stock} onChange={onChange} />

                <button disabled={saving}>{saving ? "Saving..." : "Create Product"}</button>
            </form>

            <Link href="/products" className="back-btn">
                Back
            </Link>
        </main>
    );
}