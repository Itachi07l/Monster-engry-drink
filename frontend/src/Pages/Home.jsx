import  { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, Youtube, Facebook, ChevronDown, Zap } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';


const products = [
  { name: 'ORIGINAL', sub: 'THE CLASSIC', tone: 'green', note: 'The original energy hit.' },
  { name: 'ULTRA', sub: 'ZERO SUGAR', tone: 'silver', note: 'Zero sugar. Full throttle.' },
  { name: 'MANGO LOCO', sub: 'JUICE MONSTER', tone: 'orange', note: 'A chaotic burst of juice.' },
];

function EnergyCan({ tone = 'green', mini = false }) {
  return <div className={`can-wrap ${mini ? 'can-mini' : ''}`}>
    <div className={`can can-${tone}`}>
      <div className="can-top" /><div className="can-rim" />
      <div className="can-brand">MONSTER<span>ENERGY</span></div>
      <div className="claw-mark"><i/><i/><i/></div>
      <div className="can-flavor">{tone === 'green' ? 'ORIGINAL' : tone === 'silver' ? 'ULTRA' : 'MANGO LOCO'}</div>
      <div className="can-bottom" />
    </div>
    <div className="can-shadow" />
  </div>;
}

function Home() {
const [menuOpen, setMenuOpen] = useState(false);
const navigate = useNavigate();
const location = useLocation();
  const [active, setActive] = useState('HOME');
const nav = [
    { name: 'HOME', path: '/' },
    { name: 'PRODUCTS', path: '/products' },
    { name: 'Profile', path: '/Profile' },
    { name: 'Order', path: '/order' },
    { name: 'Add to Cart', path: '/addtocart' },
    { name: 'LOGIN', path: '/login' }
];
const go = (path) => {
    setMenuOpen(false);
    navigate(path);
};

  return <div className="site-shell">
    <div className="grain" />
    <header className="header">

    {/* Logo */}
    <Link
        className="wordmark"
        to="/home"
        onClick={() => setMenuOpen(false)}
    >
        <span className="mini-claw">Ⅲ</span>
        <span>
            MONSTER
            <small>ENERGY</small>
        </span>
    </Link>

    {/* Navigation */}
    <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
        {nav.map((item) => (
            <button
                key={item.name}
                className={
                    location.pathname === item.path
                        ? 'nav-link selected'
                        : 'nav-link'
                }
                onClick={() => go(item.path)}
            >
                {item.name}
            </button>
        ))}
    </nav>

    {/* CTA */}
    <Link
        className="header-cta"
        to="/products"
        onClick={() => setMenuOpen(false)}
    >
        FIND YOUR ENERGY
        <ArrowUpRight size={15} />
    </Link>

    {/* Mobile menu */}
    <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
    >
        {menuOpen ? <X /> : <Menu />}
    </button>

</header>


    <main>
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="eyebrow-line"/> ENERGY. ATTITUDE. ACTION.</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .18 }}>UNLEASH<br/><span>THE</span> BEAST<span className="period">.</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>Fuel your next move. Make some noise.<br/>This is more than energy. This is a state of mind.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }}>
            <a className="btn-primary" href="#products">EXPLORE THE RANGE <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#our-energy">OUR ENERGY <span>↘</span></a>
          </motion.div>
          <div className="hero-foot"><span>01 / 03</span><span className="foot-line"/><span>NO LIMITS. NO APOLOGIES.</span></div>
        </div>
        <motion.div className="hero-product" initial={{ opacity: 0, scale: .8, rotate: 8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .25, ease: 'easeOut' }}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="vertical-label">ORIGINAL GREEN • 500 ML</div>
          <div className="hero-spark spark-a">✳</div><div className="hero-spark spark-b">✦</div>
          <EnergyCan />
          <div className="product-caption"><span>THE ORIGINAL</span><strong>UNLEASHED.</strong></div>
        </motion.div>
        <div className="side-index">M / 001 <span>—</span> EST. TO GO LOUD</div>
        <a className="scroll-cue" href="#our-energy"><span/> SCROLL TO EXPLORE <ChevronDown size={14}/></a>
      </section>

      <section className="ticker" aria-label="Brand statement"><div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>UNLEASH THE BEAST <b>✳</b> LIVE LOUD <b>✳</b> NEVER BACK DOWN <b>✳</b></span>)}</div></section>

      <section className="manifesto section-pad" id="our-energy">
        <div className="section-kicker"><span>01</span> / OUR ENERGY</div>
        <div className="manifesto-content"><h2>BUILT FOR<br/><em>THE UNSTOPPABLE.</em></h2><div className="manifesto-right"><p className="big-copy">For those who push further, go harder, and never wait for permission.</p><p className="muted-copy">From the first spark to the final lap, bring your own kind of energy. Find your pace, own your moment, and make every move count.</p><a className="under-link" href="#products">GET TO KNOW THE RANGE <ArrowUpRight size={16}/></a></div></div>
        <div className="manifesto-stamp"><Zap size={19}/><span>ENERGY<br/>IN EVERY<br/>DIRECTION</span></div>
      </section>

      <section className="products-section section-pad" id="products">
        <div className="products-heading"><div><div className="section-kicker"><span>02</span> / THE LINEUP</div><h2>PICK YOUR<br/><em>POISON.</em></h2></div><p>Different flavors. Different attitude.<br/>One beast of a lineup.</p></div>
        <div className="product-grid">{products.map((p, i) => <motion.article className={`product-card card-${p.tone}`} key={p.name} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .12 }}><a href="/products" aria-label={`Learn about ${p.name}`}><div className="card-glow"/><div className="card-top"><div className="card-kicker">{p.sub}</div><div className="mini-mark">M</div></div>
          <div className="card-number">0{i + 1} <span> / 03</span></div><div className="card-aura"/><EnergyCan tone={p.tone} mini/><div className="card-info"><span>{p.sub}</span><h3>{p.name}</h3><p>{p.note}</p><a href="#contact" aria-label={`Learn about ${p.name}`}><ArrowUpRight/></a></div></a>
        </motion.article>)}</div>
        <div className="product-disclaimer">PRODUCT RANGE AND FLAVORS MAY VARY BY MARKET.</div>
      </section>

      <section className="culture" id="athletes">
        <div className="culture-image"><div className="culture-overlay"/><div className="culture-vertical">MORE THAN A DRINK. IT'S A MOVEMENT.</div><div className="culture-graphic">GO<br/><span>ALL</span><br/>IN<span className="graphic-dot">.</span></div></div>
        <div className="culture-copy"><div className="section-kicker"><span>03</span> / THE CULTURE</div><h2>MADE FOR<br/><em>THE MOMENT.</em></h2><p>Big drops. Bigger dreams. The people who turn passion into progress are the ones who move culture forward.</p><a className="btn-outline" href="#contact">STEP INTO OUR WORLD <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="final-cta" id="contact"><div className="cta-glow"/><div className="section-kicker"><span>04</span> / YOUR MOVE</div><h2>WHAT'S YOUR<br/><em>NEXT MOVE?</em></h2><a className="btn-primary" href="/products">LET'S GO <ArrowUpRight size={17}/></a><div className="cta-watermark">M</div></section>
    </main>

    <footer className="footer"><a className="wordmark footer-logo" href="#home"><span className="mini-claw">Ⅲ</span><span>MONSTER<small>ENERGY</small></span></a><span className="copyright">© 2026 MONSTER ENERGY-INSPIRED CONCEPT. ALL RIGHTS RESERVED.</span><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="YouTube"><Youtube/></a><a href="#contact" aria-label="Facebook"><Facebook/></a></div><a className="back-top" href="/">BACK TO TOP ↑</a></footer>
  </div>;
}

export default Home;