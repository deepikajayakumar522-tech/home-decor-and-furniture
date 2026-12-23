
import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [loading, setLoading] = useState(false)

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: ''
  })

  const products = [
    {
      id: 1,
      name: 'Modern Sofa',
      price: 18999,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'
    },
    {
      id: 2,
      name: 'Comfort Bed',
      price: 24999,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500'
    },
    {
      id: 3,
      name: 'Decor Set',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500'
    }
  ]

  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id)

      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prevCart, { ...product, quantity: 1 }]
    })

    setOrderPlaced(false)
    setOrderError('')
  }

  const changeQuantity = (id, amount) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter(item => item.quantity > 0)
    )
  }

  const removeProduct = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  )

  const placeOrder = async (event) => {
    event.preventDefault()

    if (cart.length === 0) {
      setOrderError('Your cart is empty. Please add products.')
      return
    }

    setLoading(true)
    setOrderError('')

    try {
      const orderDetails = {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        items: cart,
        total: total
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderDetails)
      })

      const responseText = await response.text()

      let data

      try {
        data = JSON.parse(responseText)
      } catch {
        throw new Error(
          'Server returned an invalid response. Please check the backend connection.'
        )
      }

      if (!response.ok) {
        throw new Error(data.message || 'Order failed')
      }

      setOrderPlaced(true)
      setCart([])
      setShowCheckout(false)

    } catch (error) {
      setOrderError(error.message || 'Unable to connect to server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <nav className="navbar">
        <h2>Haven<span>.</span></h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <a href="#cart" className="cart-btn">
          🛒 Cart ({cartCount})
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tagline">MAKE YOUR HOME BEAUTIFUL</p>
          <h1>Design Your Space,<br />Live Your Style.</h1>
          <p>
            Discover beautiful furniture and home decor
            that make every corner feel special.
          </p>
          <a href="#products" className="shop-btn">
            Shop Collection →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Modern living room"
          />
        </div>
      </section>

      <section id="categories" className="categories">
        <h2>Explore Categories</h2>
        <p>Find everything to make your home beautiful.</p>

        <div className="category-grid">
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500" alt="Living room" />
            <h3>Living Room</h3>
          </div>

          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" alt="Bedroom" />
            <h3>Bedroom</h3>
          </div>

          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500" alt="Decor" />
            <h3>Home Decor</h3>
          </div>
        </div>
      </section>

      <section id="products" className="products">
        <h2>Popular Collections</h2>
        <p>Our favourite picks for your home.</p>

        <div className="product-grid">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price.toLocaleString('en-IN')}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {!orderPlaced && (
        <section id="cart" className="cart-section">
          <h2>Your Shopping Cart ({cartCount})</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <span>{item.name}</span>

                <div className="quantity-controls">
                  <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                </div>

                <span>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </span>

                <button onClick={() => removeProduct(item.id)}>
                  Remove
                </button>
              </div>
            ))
          )}

          <h3>Total: ₹{total.toLocaleString('en-IN')}</h3>

          <button
            className="checkout-btn"
            onClick={() => {
              setOrderError('')
              setShowCheckout(true)
            }}
            disabled={cart.length === 0}
          >
            Proceed to Checkout →
          </button>
        </section>
      )}

      {showCheckout && (
        <section className="checkout-section">
          <h2>Checkout</h2>
          <p>Enter your delivery details.</p>

          <form onSubmit={placeOrder}>
            <input
              type="text"
              placeholder="Full Name"
              value={customer.name}
              onChange={e => setCustomer({
                ...customer,
                name: e.target.value
              })}
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              pattern="[0-9]{10}"
              value={customer.phone}
              onChange={e => setCustomer({
                ...customer,
                phone: e.target.value
              })}
              required
            />

            <textarea
              placeholder="Delivery Address"
              value={customer.address}
              onChange={e => setCustomer({
                ...customer,
                address: e.target.value
              })}
              required
            />

            <h3>Order Total: ₹{total.toLocaleString('en-IN')}</h3>

            {orderError && (
              <p className="error-message">{orderError}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>

            <button
              type="button"
              onClick={() => setShowCheckout(false)}
            >
              Cancel
            </button>
          </form>
        </section>
      )}

      {orderPlaced && (
        <section className="success-message">
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, {customer.name}.</p>
          <p>Your order has been received by our server.</p>
        </section>
      )}

      <footer id="about">
        <h2>Haven.</h2>
        <p>Making every house feel like home.</p>
        <p>© 2026 Haven. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
