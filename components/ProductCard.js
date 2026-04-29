import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} />

            <div className="product-body">
                <h2>{product.name}</h2>
                <p className="category">{product.category}</p>
                <p className="price">$ {product.price}</p>
                <p>⭐ {product.rating}</p>

                {product.stock > 0 ? (
                    <p className="stock">In Stock: {product.stock}</p>
                ) : (
                    <p className="out-stock">Out of Stock</p>
                )}

                <Link className="btn" href={`/products/${product.id}`}>
                    View Details
                </Link>
            </div>
        </div>
    );
}