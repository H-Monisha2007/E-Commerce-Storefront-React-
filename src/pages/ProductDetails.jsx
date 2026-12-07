import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(''); setProduct(null);
    getProduct(id, controller.signal).then(setProduct).catch(err => {
      if (err.name !== 'AbortError') setError(err.message || 'Could not load this product.');
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="page-container"><Loader label="Loading product details..."/></div>;
  if (error || !product?.id) return <div className="page-container"><ErrorState message={error || 'This product could not be found.'}/><Link className="text-link centered-link" to="/">Back to shopping</Link></div>;

  const handleAdd = () => { for (let i=0; i<quantity; i++) addToCart(product); setAdded(true); window.setTimeout(() => setAdded(false), 1600); };
  return <div className="page-container detail-page">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to collection</Link>
    <div className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={product.title}/></div>
      <div className="detail-copy">
        <span className="product-category">{product.category}</span>
        <h1>{product.title}</h1>
        <div className="detail-rating"><span className="rating"><Star size={15} fill="currentColor"/> {product.rating?.rate ?? '—'}</span><span>{product.rating?.count ?? 0} customer ratings</span></div>
        <div className="detail-price">{formatPrice(product.price)}</div>
        <p className="detail-description">{product.description}</p>
        <div className="detail-divider"/>
        <div className="purchase-row">
          <div className="quantity-picker"><button onClick={() => setQuantity(q => Math.max(1,q-1))} aria-label="Decrease quantity"><Minus size={15}/></button><span>{quantity}</span><button onClick={() => setQuantity(q => q+1)} aria-label="Increase quantity"><Plus size={15}/></button></div>
          <button className="button button-dark purchase-button" onClick={handleAdd}>{added ? <Check size={17}/> : <ShoppingBag size={17}/>} {added ? 'Added to bag' : 'Add to bag'}</button>
        </div>
        <p className="shipping-note">✓ Ready to add to your everyday rotation</p>
      </div>
    </div>
  </div>;
}