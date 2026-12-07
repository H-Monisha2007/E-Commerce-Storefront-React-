import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(() => JSON.parse(localStorage.getItem('shopwise-wishlist') || '[]').includes(product.id));
  const toggleLike = () => {
    const saved = JSON.parse(localStorage.getItem('shopwise-wishlist') || '[]');
    const next = liked ? saved.filter(id => id !== product.id) : [...saved, product.id];
    localStorage.setItem('shopwise-wishlist', JSON.stringify(next)); setLiked(!liked);
  };
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
        <img src={product.image} alt={product.title} loading="lazy"/>
      </Link>
      <button className={`wishlist-button ${liked ? 'is-liked' : ''}`} onClick={toggleLike} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={17} fill={liked ? 'currentColor' : 'none'}/></button>
    </div>
    <div className="product-card-info">
      <span className="product-category">{product.category}</span>
      <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
      <div className="product-meta"><strong>{formatPrice(product.price)}</strong><span className="rating"><Star size={13} fill="currentColor"/> {product.rating?.rate ?? '—'}</span></div>
      <button className="add-button" onClick={() => addToCart(product)}><Plus size={15}/> Add to bag</button>
    </div>
  </article>;
}