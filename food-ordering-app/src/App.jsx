import React, { useState } from 'react';
import Menu from './Menu';
import Cart from './Cart';
import Contact from './Contact';

function App() {
  const [screen, setScreen] = useState('home');
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartId: Date.now() + Math.random() }]);
  };

  const handleRemoveFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handlePlaceOrder = () => {
    setCart([]);
    setScreen('confirmation');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'menu':
        return (
          <>
            <Menu onAddToCart={handleAddToCart} />
            <Cart
              items={cart}
              onRemove={handleRemoveFromCart}
              onPlaceOrder={handlePlaceOrder}
            />
          </>
        );
      case 'contact':
        return <Contact />;
      case 'confirmation':
        return (
          <section className="screen confirmation">
            <h2>✅ Order placed successfully!</h2>
            <p>Thanks for choosing Foodies. Your delicious meal is on its way.</p>
            <button className="primary-btn" onClick={() => setScreen('menu')}>
              Back to Menu
            </button>
          </section>
        );
      case 'home':
      default:
        return (
          <section className="screen home">
            <h1>Welcome to Foodies</h1>
            <p className="tagline">Delicious food, delivered fast.</p>
            <button className="primary-btn" onClick={() => setScreen('menu')}>
              Start Ordering
            </button>
          </section>
        );
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo" onClick={() => setScreen('home')}>
          🍽️ Foodies
        </div>
        <ul className="nav-links">
          <li
            className={screen === 'home' ? 'active' : ''}
            onClick={() => setScreen('home')}
          >
            Home
          </li>
          <li
            className={screen === 'menu' ? 'active' : ''}
            onClick={() => setScreen('menu')}
          >
            Menu
          </li>
          <li
            className={screen === 'contact' ? 'active' : ''}
            onClick={() => setScreen('contact')}
          >
            Contact
          </li>
        </ul>
      </nav>
      <main className="main-content">{renderScreen()}</main>
      <footer className="footer">Built with ❤️ using React.</footer>
    </div>
  );
}

export default App;
