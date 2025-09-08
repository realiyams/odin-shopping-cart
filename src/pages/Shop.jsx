import PropTypes from "prop-types";
import { useState, useEffect } from "react";

export default function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=15")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        const initialQuantities = {};
        data.forEach((p) => (initialQuantities[p.id] = 1));
        setQuantities(initialQuantities);
      });
  }, []);

  const handleChange = (id, value) => {
    const num = Math.max(1, parseInt(value) || 1); // minimal 1
    setQuantities({ ...quantities, [id]: num });
  };

  const increment = (id) => {
    setQuantities({ ...quantities, [id]: quantities[id] + 1 });
  };

  const decrement = (id) => {
    setQuantities({ ...quantities, [id]: Math.max(1, quantities[id] - 1) });
  };

  return (
    <section className="page shop-page">
      <h1>Shop</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">${product.price.toFixed(2)}</p>

            <div className="quantity-controls">
              <button onClick={() => decrement(product.id)}>-</button>
              <input
                type="number"
                value={quantities[product.id] || 1}
                onChange={(e) => handleChange(product.id, e.target.value)}
              />
              <button onClick={() => increment(product.id)}>+</button>
            </div>

            <button
              className="add-btn"
              onClick={() =>
                addToCart(product, quantities[product.id] || 1)
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

Shop.propTypes = {
  addToCart: PropTypes.func.isRequired,
};
