import React from "react";

export default function Cart({ items, onRemove, onPlaceOrder }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  function handleRemove(index) {
    onRemove(index);
  }

  function handlePlaceOrder() {
    if (items.length > 0) onPlaceOrder();
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {items.length === 0 ? <p>No items in cart.</p> : null}
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price.toFixed(2)}{" "}
            <button className="remove-btn" onClick={() => handleRemove(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <p><strong>Total: ${total.toFixed(2)}</strong></p>

      <button
        type="button"
        className="place-btn"
        disabled={items.length === 0}
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>
    </div>
  );
}
