import React from 'react';

function Cart({ items, onRemove, onPlaceOrder }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <aside className="cart">
      <h2>🛒 Your Cart</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty. Add some delicious items!</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.cartId} className="cart-item">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-price">${item.price.toFixed(2)}</span>
                <button
                  className="remove-btn"
                  onClick={() => onRemove(item.cartId)}
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total:</strong>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="primary-btn place-order-btn" onClick={onPlaceOrder}>
            Place Order
          </button>
        </>
      )}
    </aside>
  );
}

export default Cart;
