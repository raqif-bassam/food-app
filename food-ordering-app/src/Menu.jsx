import React, { useState, useEffect } from 'react';
import FoodItem from './FoodItem';
import { fetchMenuItems } from './api';

function Menu({ onAddToCart }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchMenuItems()
      .then((res) => {
        if (!cancelled) {
          setItems(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Failed to load menu');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section className="screen menu">
        <h2>Our Menu</h2>
        <p className="loading-text">Loading delicious items...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="screen menu">
        <h2>Our Menu</h2>
        <p className="error-text">{error}</p>
      </section>
    );
  }

  return (
    <section className="screen menu">
      <h2>Our Menu</h2>
      <div className="menu-grid">
        {items.map((item) => (
          <FoodItem key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default Menu;
