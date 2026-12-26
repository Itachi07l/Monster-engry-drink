import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Search, SlidersHorizontal, Zap, Menu, X, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productApi } from './productApi';
import '../ProductStyle.css';

function Card({ p, i }) {
  const productId = p.slug || p._id;

  return (
    <Link
      to={`/products/${productId}`}
      className="product-card-link"
    >
      <motion.article
        className="product-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
      >
        <div className="product-visual">
          {p.featured && (
            <b className="featured-tag">FEATURED DROP</b>
          )}

          <span className="product-index">
            {String(i + 1).padStart(2, "0")}
          </span>

          <div className="image-halo" />

          <img
            src={p.imageUrl}
            alt={p.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.opacity = 0;
            }}
          />

          <div className="visual-caption">
            MONSTER <b>ENERGY</b>
          </div>
        </div>

        <div className="product-info">
          <div className="product-meta">
            <span>{p.category}</span>
            <span>{p.size}</span>
          </div>

          <h3>{p.name}</h3>

          <p className="tagline">{p.tagline}</p>

          <p className="description">{p.description}</p>

          <div className="specs">
            <span>
              <b>{p.sugar || "Check label"}</b>
              <small>SUGAR</small>
            </span>

            <span>
              <b>{p.caffeineMg ?? "—"} mg</b>
              <small>CAFFEINE*</small>
            </span>

            <span>
              <b>{p.flavor || "—"}</b>
              <small>FLAVOR</small>
            </span>
          </div>

          <div className="card-bottom">
            <strong>
              ₹{Number(p.price).toLocaleString("en-IN")}
              <small> / {p.size}</small>
            </strong>

            <span className="view-product">
              VIEW DETAILS <ArrowUpRight size={17} />
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
export default function Products() {

    const [items, setItems] = useState([]), [category, setCategory] = useState('ALL'), [search, setSearch] = useState(''), [sort, setSort] = useState('featured'), [loading, setLoading] = useState(true), [apiError, setApiError] = useState(''), [menuOpen, setMenuOpen] = useState(false);
             const categories = useMemo(() => {
  return [
    'ALL',
    ...new Set(items.map(p => p.category).filter(Boolean))
  ];
}, [items]);
useEffect(() => {
  const fetchProducts = async () => {

    try {
      setLoading(true);
      setApiError('');

      const response = await productApi.getAll();

      console.log("PRODUCT API RESPONSE:", response);

      // Supports different backend response formats
      const products = Array.isArray(response)
        ? response
        : Array.isArray(response.products)
        ? response.products
        : Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.products)
        ? response.data.products
        : [];

      setItems(products);

      if (products.length === 0) {
        setApiError("No products found in the database.");
      }

    } catch (error) {
      console.error("PRODUCT API ERROR:", error);

      setApiError(
        error.response?.data?.message ||
        error.message ||
        "Unable to load products."
      );

    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);
    const shown = useMemo(() => { let a = items.filter(p => (category === 'ALL' || p.category === category) && `${p.name} ${p.category} ${p.flavor || ''}`.toLowerCase().includes(search.toLowerCase())); if (sort === 'price-low') a.sort((x, y) => x.price - y.price); if (sort === 'price-high') a.sort((x, y) => y.price - x.price); if (sort === 'name') a.sort((x, y) => x.name.localeCompare(y.name)); if (sort === 'featured') a.sort((x, y) => Number(!!y.featured) - Number(!!x.featured)); return a }, [items, category, search, sort]);
    return <div className="products-page"><div className="grain" /><header className="shop-header"><Link className="brand" to="/"><span className="claw">Ⅲ</span><span>MONSTER<small>ENERGY</small></span></Link><nav className={menuOpen ? 'shop-nav open' : 'shop-nav'}><Link to="/">HOME</Link><Link to="/Profile">PROFILE</Link><Link to="/order">ORDER</Link><Link to="/addtocart">ADD TO CART</Link><Link to="/login">LOGIN</Link></nav><Link to="/login" className="account-link">MEMBERS ACCESS <ArrowUpRight size={15} /></Link><button className="mobile-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button></header>
        <main><section className="shop-hero"><div className="hero-lines" /><div className="hero-copy"><motion.div className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><Zap size={14} fill="currentColor" /> THE MONSTER LINEUP</motion.div><motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>FIND YOUR<br /><em>FUEL.</em></motion.h1><p>Different flavors. Different attitude.<br />Find the energy that matches your moment.</p><a className="explore-link" href="#catalog">EXPLORE THE RANGE <ArrowUpRight size={17} /></a></div><div className="hero-side"><span>BUILT FOR THE BOLD</span><div className="hero-can"><div className="can-claw">Ⅲ</div><b>MONSTER</b><small>ENERGY</small><i>ORIGINAL</i></div><span>EST. TO GO LOUD</span></div><div className="hero-counter">01 <i /> 05</div></section>
            <section className="catalog-section" id="catalog"><div className="catalog-heading"><div><span className="section-label">/// THE COLLECTION</span><h2>THE <em>LINEUP.</em></h2></div><p>Choose your flavor. Own your pace.</p></div><div className="catalog-tools"><div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search flavors, ranges..." /></div><div className="filters">{categories.map(c => <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="sort-box"><SlidersHorizontal size={15} /><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name A–Z</option></select></label></div>{apiError && <div className="api-notice"><RefreshCw size={15} />{apiError}</div>}{loading ? <div className="loading-state">LOADING THE LINEUP <span className="loader" /></div> : <><div className="results-line"><span>{shown.length} PRODUCTS</span><span>FIND YOUR NEXT FAVORITE <b>↘</b></span></div>{shown.length ? <div className="product-grid"><AnimatePresence>{shown.map((p, i) => <Card key={p._id || p.slug || p.name} p={p} i={i} />)}</AnimatePresence></div> : <div className="empty-state">NO FLAVORS FOUND. TRY ANOTHER SEARCH.</div>}</>}<p className="fine-print">*Caffeine and nutrition values are indicative placeholders. Always check the product label. Product availability, sizes and prices vary by market.</p></section><section className="story-band" id="story"><span>NOT JUST A FLAVOR.</span><h2>IT'S A WHOLE<br /><em>STATE OF MIND.</em></h2><p>Discover the range and choose the one that speaks your language.</p><a href="#catalog">BACK TO THE LINEUP ↑</a></section></main><footer className="shop-footer"><Link className="brand" to="/home"><span className="claw">Ⅲ</span><span>MONSTER<small>ENERGY</small></span></Link><span>© 2026 MONSTER-INSPIRED DEMO</span><span>UNLEASH THE BEAST.</span></footer></div>
}
