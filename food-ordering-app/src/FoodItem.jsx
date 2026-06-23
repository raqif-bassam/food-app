import React from 'react';
import { MdAddShoppingCart } from 'react-icons/md';

function FoodItem({ item, onAddToCart }) {
  return (
    <article className="food-item">
      <img
        className="food-item-image"
        src={item.image}
        alt={item.name}
        loading="lazy"
      />
      <div className="food-item-body">
        <h3>{item.name}</h3>
        <p className="description">{item.description}</p>
        <div className="food-item-footer">
          <span className="price">${item.price.toFixed(2)}</span>
          <button className="primary-btn" onClick={() => onAddToCart(item)}>
            <MdAddShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodItem;
