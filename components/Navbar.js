import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">FTS</div>

            <div className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/products">Products</Link>
                <Link href="/about">About Us</Link>
                <Link href="/contact">Contact Us</Link>
                <Link href="/cart" className="cart-link">
                    <i className="fa-solid fa-cart-shopping"></i> Cart
                </Link>
            </div>
        </nav>
    );
}