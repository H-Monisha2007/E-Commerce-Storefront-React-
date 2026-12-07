import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { itemCount } = useCart();
  const { dark, toggleTheme } = useTheme();
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="ShopWise home">
        <span className="brand-mark"><Store size={20} strokeWidth={2.4} /></span>
        <span>shopwise<span className="brand-dot">.</span></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Discover</NavLink>
        <NavLink to="/cart" className="cart-nav">Cart <span className="cart-count">{itemCount}</span></NavLink>
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <Link to="/cart" className="bag-button" aria-label={`Shopping cart with ${itemCount} items`}>
          <ShoppingBag size={18}/><span>Bag</span><b>{itemCount}</b>
        </Link>
      </div>
    </div>
  </header>;
}