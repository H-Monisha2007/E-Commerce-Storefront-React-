import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight, Sparkles } from 'lucide-react';
import { getCategories, getProducts } from '../services/api';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import ProductGrid from '../components/ProductGrid';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true); setError('');
      try {
        const [productData, categoryData] = await Promise.all([
          getProducts(controller.signal), getCategories(controller.signal)
        ]);
        setProducts(productData); setCategories(categoryData);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to connect to the store.');
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    load();
    return () => controller.abort();
  }, [reload]);

  const visibleProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesQuery = product.title.toLowerCase().includes(query.trim().toLowerCase());
      const matchesCategory = category === 'all' || product.category === category;
      return matchesQuery && matchesCategory;
    });
    if (sort === 'price-asc') result = [...result].sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a,b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a,b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    return result;
  }, [products, query, category, sort]);

  return <div className="page-container home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</div>
        <h1>Good things.<br/><em>Great finds.</em></h1>
        <p>Discover pieces you'll love, from daily essentials to little upgrades that make a difference.</p>
        <a href="#shop" className="button button-dark">Explore the collection <ArrowUpRight size={17}/></a>
      </div>
      <div className="hero-art" aria-label="Decorative shopping collection">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-sticker">CURATED<br/>FOR YOU</div>
        <div className="hero-sun"/>
        <div className="hero-caption">A little joy<br/>in every find.</div>
        <div className="hero-shape shape-one"/><div className="hero-shape shape-two"/><div className="hero-shape shape-three"/>
      </div>
    </section>

    <section className="shop-section" id="shop">
      <div className="section-heading"><div><span className="eyebrow muted">MADE FOR YOUR EVERYDAY</span><h2>Shop the collection<span className="brand-dot">.</span></h2></div>
        <span className="result-count">{loading ? 'Loading products' : `${visibleProducts.length} products`}</span></div>
      <div className="toolbar">
        <label className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/></label>
        <div className="filter-control"><SlidersHorizontal size={16}/><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="price-asc">Price: Low to high</option><option value="price-desc">Price: High to low</option><option value="rating">Top rated</option></select>
      </div>
      {loading ? <Loader label="Loading the collection..."/> : error ? <ErrorState message={error} onRetry={() => setReload(v => v + 1)}/> : <ProductGrid products={visibleProducts}/>}
    </section>
  </div>;
}