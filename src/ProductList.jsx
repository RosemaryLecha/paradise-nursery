import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addItem } from './CartSlice';
import './App.css';

const plantsData = [
  // ─── Aromatic Plants ──────────────────────────────────────────────
  {
    id: 1,
    name: 'Lavender',
    category: 'Aromatic Plants',
    price: 12.99,
    description: 'Calming fragrance, perfect for bedrooms and relaxation corners.',
    image: 'https://images.unsplash.com/photo-1595771805070-ffd7c8473d8c?w=400&q=80',
  },
  {
    id: 2,
    name: 'Rosemary',
    category: 'Aromatic Plants',
    price: 9.99,
    description: 'Piney, invigorating scent. Great for kitchens and desks.',
    image: 'https://images.unsplash.com/photo-1509226607459-5c1c835a3f48?w=400&q=80',
  },
  {
    id: 3,
    name: 'Peppermint',
    category: 'Aromatic Plants',
    price: 7.99,
    description: 'Refreshing minty aroma that energizes any room.',
    image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&q=80',
  },
  {
    id: 4,
    name: 'Basil',
    category: 'Aromatic Plants',
    price: 6.99,
    description: 'Sweet, herby fragrance. Doubles as a culinary herb.',
    image: 'https://images.unsplash.com/photo-1600511773666-f22ece9e5c76?w=400&q=80',
  },
  {
    id: 5,
    name: 'Lemongrass',
    category: 'Aromatic Plants',
    price: 10.99,
    description: 'Citrusy, fresh scent that naturally repels insects.',
    image: 'https://images.unsplash.com/photo-1622226267619-8c8c21d0e6c6?w=400&q=80',
  },
  {
    id: 6,
    name: 'Jasmine',
    category: 'Aromatic Plants',
    price: 14.99,
    description: 'Sweet floral fragrance that fills the entire room at night.',
    image: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=400&q=80',
  },

  // ─── Medicinal Plants ─────────────────────────────────────────────
  {
    id: 7,
    name: 'Aloe Vera',
    category: 'Medicinal Plants',
    price: 11.99,
    description: 'Soothes burns and skin irritations. Easy to care for.',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80',
  },
  {
    id: 8,
    name: 'Chamomile',
    category: 'Medicinal Plants',
    price: 8.99,
    description: 'Calming herb used in teas for sleep and digestion.',
    image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400&q=80',
  },
  {
    id: 9,
    name: 'Echinacea',
    category: 'Medicinal Plants',
    price: 13.99,
    description: 'Boosts immunity. Beautiful purple flowers too.',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&q=80',
  },
  {
    id: 10,
    name: 'Ginger',
    category: 'Medicinal Plants',
    price: 9.49,
    description: 'Anti-inflammatory root plant for digestive health.',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80',
  },
  {
    id: 11,
    name: 'Turmeric',
    category: 'Medicinal Plants',
    price: 10.49,
    description: 'Golden root known for powerful anti-inflammatory properties.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80',
  },
  {
    id: 12,
    name: 'Calendula',
    category: 'Medicinal Plants',
    price: 8.49,
    description: 'Bright orange flowers with skin-healing and antiseptic uses.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80',
  },

  // ─── Air Purifying Plants ─────────────────────────────────────────
  {
    id: 13,
    name: 'Spider Plant',
    category: 'Air Purifying Plants',
    price: 8.99,
    description: 'Removes toxins from the air. Nearly impossible to kill.',
    image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80',
  },
  {
    id: 14,
    name: 'Peace Lily',
    category: 'Air Purifying Plants',
    price: 15.99,
    description: 'Elegant white blooms. Excellent at filtering indoor air.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=80',
  },
  {
    id: 15,
    name: 'Snake Plant',
    category: 'Air Purifying Plants',
    price: 13.49,
    description: 'Converts CO₂ to O₂ at night. Perfect for bedrooms.',
    image: 'https://images.unsplash.com/photo-1534710961216-75c88202f43e?w=400&q=80',
  },
  {
    id: 16,
    name: 'Pothos',
    category: 'Air Purifying Plants',
    price: 7.99,
    description: 'Trailing vines that remove formaldehyde from the air.',
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=400&q=80',
  },
  {
    id: 17,
    name: 'Boston Fern',
    category: 'Air Purifying Plants',
    price: 11.49,
    description: 'Lush, feathery fronds that humidify and purify air.',
    image: 'https://images.unsplash.com/photo-1612540139150-4b5c5456e4f3?w=400&q=80',
  },
  {
    id: 18,
    name: 'Bamboo Palm',
    category: 'Air Purifying Plants',
    price: 19.99,
    description: 'Tropical beauty ranked top by NASA for air purification.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  },
];

const categoryIcons = {
  'Aromatic Plants': '🌸',
  'Medicinal Plants': '🌿',
  'Air Purifying Plants': '🍃',
};

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🌿 <span>Paradise</span> Nursery
      </Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-icon-btn">
          🛒 Cart
          {cartCount > 0 && (
            <span className="cart-count-badge">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const addedIds = new Set(cartItems.map((item) => item.id));

  const categories = [...new Set(plantsData.map((p) => p.category))];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-page">
      <Navbar cartCount={cartCount} />

      <div className="product-hero">
        <h1>Our Plant Collection</h1>
        <p>Handpicked houseplants for every home and lifestyle</p>
      </div>

      <div className="products-container">
        {categories.map((category) => (
          <section key={category} className="category-section">
            <div className="category-header">
              <span className="category-icon">{categoryIcons[category]}</span>
              <h2 className="category-title">{category}</h2>
              <div className="category-divider" />
            </div>

            <div className="plants-grid">
              {plantsData
                .filter((p) => p.category === category)
                .map((plant) => {
                  const inCart = addedIds.has(plant.id);
                  return (
                    <div key={plant.id} className="plant-card">
                      <img src={plant.image} alt={plant.name} />
                      <div className="plant-card-body">
                        <div className="plant-card-name">{plant.name}</div>
                        <div className="plant-card-desc">{plant.description}</div>
                      </div>
                      <div className="plant-card-footer">
                        <span className="plant-price">${plant.price.toFixed(2)}</span>
                        <button
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(plant)}
                          disabled={inCart}
                        >
                          {inCart ? '✓ Added' : '+ Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export { Navbar, plantsData };
export default ProductList;
