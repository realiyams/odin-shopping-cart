/* src/pages/Home.jsx */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=3")
      .then((res) => res.json())
      .then((data) => setFeatured(data));
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to Our Store 🛍️</h1>
        <p>Discover amazing products at unbeatable prices.</p>
        <Link to="/shop" className="cta-btn">
          Shop Now
        </Link>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featured.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
              <p>${item.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Get your products quickly and safely with our trusted delivery service.</p>
          </div>
          <div className="feature-card">
            <h3>💳 Secure Payment</h3>
            <p>All transactions are protected with the latest security technology.</p>
          </div>
          <div className="feature-card">
            <h3>⭐ Quality Products</h3>
            <p>We only sell the best items, carefully selected for you.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to start shopping?</h2>
        <Link to="/shop" className="cta-btn">
          Browse Products
        </Link>
      </section>
    </div>
  );
}
