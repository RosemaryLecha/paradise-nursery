import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-badge">🌿 Premium Houseplants</div>

      <h1 className="landing-title">
        Welcome to<br />
        <span>Paradise</span> Nursery
      </h1>

      <p className="landing-subtitle">
        Discover hand-curated houseplants that transform your living spaces into
        thriving, breathing paradises.
      </p>

      <Link to="/products" className="landing-btn">
        Get Started →
      </Link>

      <div className="landing-features">
        {[
          { icon: '🌱', label: '200+ Varieties' },
          { icon: '🚚', label: 'Free Shipping' },
          { icon: '💚', label: 'Expertly Grown' },
          { icon: '🔄', label: '30-Day Guarantee' },
        ].map((f) => (
          <div key={f.label} className="landing-feature">
            <span className="icon">{f.icon}</span>
            <span>{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<CartItem />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
