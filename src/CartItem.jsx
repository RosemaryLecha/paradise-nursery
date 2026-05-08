import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeItem, updateQuantity, clearCart } from './CartSlice';
import { Navbar } from './ProductList';
import './App.css';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showModal, setShowModal] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleIncrease = (id) => {
    dispatch(updateQuantity({ id, type: 'increment' }));
  };

  const handleDecrease = (id) => {
    dispatch(updateQuantity({ id, type: 'decrement' }));
  };

  const handleCheckout = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    dispatch(clearCart());
  };

  return (
    <div className="cart-page">
      <Navbar cartCount={cartCount} />

      <div className="cart-hero">
        <h1>🛒 Your Shopping Cart</h1>
      </div>

      <div className="cart-container">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="big-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p style={{ marginBottom: '28px' }}>
              Looks like you haven't added any plants yet.
            </p>
            <Link to="/products" className="btn-continue" style={{ display: 'inline-block', maxWidth: '260px' }}>
              Browse Plants
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-row">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />

                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit">
                    Unit price: ${item.price.toFixed(2)}
                  </div>
                </div>

                <div className="cart-qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrease(item.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-number">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrease(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  className="delete-btn"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Items ({cartCount})</span>
                <span>${totalCost.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span style={{ color: '#4a7c40', fontWeight: 700 }}>Free</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${totalCost.toFixed(2)}</span>
              </div>

              <div className="cart-actions">
                <Link to="/products" className="btn-continue">
                  ← Continue Shopping
                </Link>
                <button className="btn-checkout" onClick={handleCheckout}>
                  Checkout →
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🎉</div>
            <h2>Coming Soon!</h2>
            <p>
              Thank you for shopping at Paradise Nursery! Our checkout feature
              is coming soon. Your cart total was{' '}
              <strong>${totalCost.toFixed(2)}</strong>.
            </p>
            <button className="modal-close-btn" onClick={handleCloseModal}>
              Back to Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
