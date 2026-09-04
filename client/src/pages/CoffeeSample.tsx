/**
 * Coffee sample design reminder: a warm, tactile coffee-house landing page built from espresso,
 * oat, and amber tones. Use generous type, thin rules, and calm motion rather than generic cards.
 */
import { ArrowDown, ArrowLeft, ArrowUpRight, Coffee, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import "./coffee-sample.css";

const menu = [
  { name: "Espresso", detail: "Short, dark, and direct.", price: "₹100" },
  { name: "Cappuccino", detail: "Velvety milk, deep roast.", price: "₹160" },
  { name: "Cold brew", detail: "Slow-steeped for a softer finish.", price: "₹190" },
  { name: "House latte", detail: "Comfort in a ceramic cup.", price: "₹180" },
];

export default function CoffeeSample() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const originalTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const originalDescription = description?.getAttribute("content") ?? "";
    document.title = "Coffee Website Sample | Hardeep Singh";
    description?.setAttribute("content", "A live basic coffee website sample by Hardeep Singh, created for small cafés and coffee brands.");
    return () => {
      document.title = originalTitle;
      description?.setAttribute("content", originalDescription);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="coffee-site">
      <div className="coffee-portfolio-spine" aria-hidden="true"><span /></div>
      <header className="coffee-nav">
        <a href="/" className="coffee-back coffee-portfolio-lockup" aria-label="Return to Hardeep Singh portfolio">
          <span className="coffee-portfolio-mark" aria-hidden="true"><ArrowLeft size={13} /></span>
          <span><strong>Hardeep Singh</strong><small>Portfolio sample / 01</small></span>
        </a>
        <a className="coffee-wordmark" href="#top" onClick={closeMenu}>
          The Coffee<br /><em>Corner</em>
        </a>
        <nav className="coffee-nav-links" aria-label="Coffee sample navigation">
          <a href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#visit">Visit</a>
        </nav>
        <button className="coffee-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        {menuOpen && (
          <nav className="coffee-mobile-nav" aria-label="Coffee sample navigation">
            <a href="#menu" onClick={closeMenu}>Menu</a>
            <a href="#story" onClick={closeMenu}>Our story</a>
            <a href="#visit" onClick={closeMenu}>Visit</a>
          </nav>
        )}
      </header>

      <section id="top" className="coffee-hero">
        <div className="coffee-hero-copy">
          <p className="coffee-eyebrow"><span /> Portfolio sample 01 · Small-batch coffee</p>
          <h1>Good coffee,<br /><em>better pause.</em></h1>
          <p className="coffee-hero-intro">A quiet corner for considered cups, slow conversations, and the small ritual of showing up for yourself.</p>
          <a className="coffee-primary" href="#menu">Explore our menu <ArrowDown size={17} /></a>
        </div>
        <div className="coffee-hero-art" aria-hidden="true">
          <div className="coffee-sun" />
          <div className="coffee-cup"><Coffee size={98} strokeWidth={1.05} /></div>
          <span className="coffee-steam coffee-steam-a" />
          <span className="coffee-steam coffee-steam-b" />
          <span className="coffee-stamp">Brewed<br />slow</span>
          <p>Take a minute.</p>
        </div>
      </section>

      <section id="menu" className="coffee-menu-section" aria-labelledby="coffee-menu-title">
        <div className="coffee-section-label"><span>01</span> Coffee menu</div>
        <div className="coffee-menu-heading">
          <h2 id="coffee-menu-title">A small menu,<br /><em>made with care.</em></h2>
          <p>This sample page uses a simple menu layout that can be adapted for any local café or coffee brand.</p>
        </div>
        <div className="coffee-menu-list">
          {menu.map((item, index) => (
            <article key={item.name}>
              <span className="coffee-menu-index">0{index + 1}</span>
              <div><h3>{item.name}</h3><p>{item.detail}</p></div>
              <strong>{item.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className="coffee-story" aria-labelledby="coffee-story-title">
        <div className="coffee-story-disc" aria-hidden="true">TC</div>
        <div className="coffee-story-copy">
          <p className="coffee-eyebrow coffee-eyebrow-light"><span /> The story</p>
          <h2 id="coffee-story-title">Made for unhurried <em>moments.</em></h2>
          <p>This basic concept is designed to make a small coffee business feel memorable online: a clear introduction, an inviting menu, and an easy path for visitors to discover what is on offer.</p>
        </div>
      </section>

      <section id="visit" className="coffee-visit" aria-labelledby="coffee-visit-title">
        <p className="coffee-section-label"><span>02</span> A simple digital front door</p>
        <h2 id="coffee-visit-title">Want a coffee website<br />with your own flavour?</h2>
        <a className="coffee-outline" href="/#contact">Start a conversation <ArrowUpRight size={17} /></a>
      </section>

      <footer className="coffee-footer">
        <span>Hardeep Singh · Portfolio sample</span>
        <span>Coffee-house concept · 2026</span>
      </footer>
    </main>
  );
}
