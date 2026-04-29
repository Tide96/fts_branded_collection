import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <h1>Create your own style and shine!</h1>
          <p>
            Do not let fashion own you. Choose what you want to express through
            your style.
          </p>
          <Link href="/products" className="hero-btn">
            Explore Now
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">👟 Sneakers</div>
          <div className="category-card">👕 Tees</div>
          <div className="category-card">🧥 Hoodies</div>
          <div className="category-card">👖 Pants</div>
        </div>
      </section>

      <section className="section">
        <h2>Customer Feedback</h2>

        <div className="feedback-grid">
          <blockquote>“Smart and fashionable designs can be found here.”</blockquote>
          <blockquote>“Great stuffs!”</blockquote>
          <blockquote>“I ordered again and again. Marvelous!”</blockquote>
        </div>
      </section>
    </main>
  );
}