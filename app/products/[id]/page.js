"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ProductDetailPage() {
    const { id } = useParams();
    const router = useRouter();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchProduct() {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        if (res.ok) {
            setProduct(data);
        }

        setLoading(false);
    }

    useEffect(() => {
        fetchProduct();
    }, [id]);

    async function addToCart() {
        if (!product) return;

        const res = await fetch("/api/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ product_id: product.id }),
        });

        if (res.ok) {
            alert("Added to cart!");
            router.push("/cart");
        }
    }

    async function deleteProduct() {
        if (!confirm("Delete this product?")) return;

        const res = await fetch(`/api/products/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            router.push("/products");
        }
    }

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (!product) {
        return <div className="loading">Product not found</div>;
    }

    return (
        <main className="detail-page">
            <img src={product.image} alt={product.name} />

            <div>
                <h1>{product.name}</h1>
                <p className="category">{product.category}</p>
                <h2>$ {Number(product.price || 0).toFixed(2)}</h2>
                <p>{product.description}</p>
                <p>⭐ Rating: {product.rating}</p>
                <p>Stock: {product.stock}</p>

                <div className="actions">
                    <button onClick={addToCart}>Add to Cart</button>

                    <Link href={`/products/${id}/edit`} className="btn">
                        Edit
                    </Link>

                    <button onClick={deleteProduct} className="danger">
                        Delete
                    </button>

                    <Link href="/products" className="back-btn">
                        Back
                    </Link>
                </div>
            </div>
        </main>
    );
}