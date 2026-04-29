"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProductPage() {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            const res = await fetch(`/api/products/${id}`);
            const data = await res.json();

            if (res.ok) {
                setForm({
                    name: data.name || "",
                    category: data.category || "",
                    price: data.price || "",
                    image: data.image || "",
                    description: data.description || "",
                    rating: data.rating || "",
                    stock: data.stock || "",
                });
            }

            setLoading(false);
        }

        fetchProduct();
    }, [id]);

    function onChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function onSubmit(e) {
        e.preventDefault();

        const res = await fetch(`/api/products/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...form,
                price: Number(form.price),
                rating: Number(form.rating),
                stock: Number(form.stock),
            }),
        });

        if (res.ok) {
            router.push(`/products/${id}`);
        } else {
            alert("Update failed");
        }
    }

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <main className="form-page">
            <h1>Edit Product</h1>

            <form onSubmit={onSubmit} className="form">
                <input name="name" value={form.name} onChange={onChange} required />
                <input name="category" value={form.category} onChange={onChange} required />
                <input name="price" value={form.price} onChange={onChange} required />
                <input name="image" value={form.image} onChange={onChange} required />
                <textarea name="description" value={form.description} onChange={onChange} />
                <input name="rating" value={form.rating} onChange={onChange} />
                <input name="stock" value={form.stock} onChange={onChange} />

                <button>Save Changes</button>
            </form>

            <Link href={`/products/${id}`} className="back-btn">
                Cancel
            </Link>
        </main>
    );
}