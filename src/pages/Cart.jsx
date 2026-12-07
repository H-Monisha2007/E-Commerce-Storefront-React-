import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function Cart() {
  const { cart, itemCount, subtotal, changeQuantity, removeFromCart } = useCart();
  return <div className="page-container cart-page">
    <div className="cart-heading"><div><span className="eyebrow muted">YOUR SELECTION</span><h1>Your bag<span className="brand-dot">.</span></h1></div><span className="result-count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span></div>
    {!cart.length ? <div className="empty-cart"><div className="empty-bag"><ShoppingBag size={32}/></div><h2>Your bag is taking a breather.</h2><p>Looks like you haven't found your next favorite yet.</p><Link to="/" className="button button-dark">Continue shopping <ArrowLeft size={16}/></Link></div> :
      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {cart.map(item => <article className="cart-item" key={item.id}>
            <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title}/></Link>
            <div className="cart-item-info"><span className="product-category">{item.category}</span><Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link><strong>{formatPrice(item.price)}</strong>
              <div className="cart-item-actions"><div className="quantity-picker compact"><button onClick={() => changeQuantity(item.id,-1)} aria-label={`Decrease ${item.title} quantity`}><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id,1)} aria-label={`Increase ${item.title} quantity`}><Plus size={13}/></button></div><button className="remove-button" onClick={() => removeFromCart(item.id)}><Trash2 size={14}/> Remove</button></div>
            </div>
            <strong className="line-total">{formatPrice(item.price * item.quantity)}</strong>
          </article>)}
        </section>
        <aside className="order-summary"><span className="eyebrow muted">ORDER SUMMARY</span><h2>Almost yours.</h2>
          <div className="summary-line"><span>Items ({itemCount})</span><span>{formatPrice(subtotal)}</span></div>
          <div className="summary-line"><span>Shipping</span><span className="free-shipping">Free</span></div>
          <div className="summary-line"><span>Taxes</span><span>Calculated at checkout</span></div>
          <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <button className="button button-dark checkout-button" onClick={() => window.alert('This is a frontend demo. Checkout is not connected.')}>Continue to checkout <ArrowLeft size={16}/></button>
          <p className="demo-note">Demo storefront · no payment will be collected</p>
          <Link to="/" className="continue-link"><ArrowLeft size={14}/> Continue shopping</Link>
        </aside>
      </div>}
  </div>;
}