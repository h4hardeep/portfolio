import { ArrowLeft, Check } from "lucide-react";
import { useEffect } from "react";
import "./atelier-noir-sample.css";

const products = [
  ["01", "Outerwear", "Obsidian Tailored Coat", "$890", "Brushed wool · Black", "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"],
  ["02", "Shirting", "No. 04 Draped Shirt", "$320", "Fluid silk · Ivory", "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=85"],
  ["03", "Tailoring", "Meridian Wool Trousers", "$410", "Italian wool · Stone", "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=85"],
  ["04", "Tailoring", "Atelier Structure Blazer", "$760", "Structured wool · Charcoal", "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85"],
  ["05", "Knitwear", "Sable Knit Dress", "$540", "Compact knit · Oxblood", "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"],
  ["06", "Accessories", "Élan Leather Shoulder Bag", "$680", "Vegetable-tanned leather · Umber", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85"],
];

const journalNotes = [
  ["01", "16.08.26", "Construction", "The Architecture of a Coat", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85"],
  ["02", "03.07.26", "Material", "Why Texture Matters", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85"],
  ["03", "19.06.26", "Colour", "A Study in Quiet Color", "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=85"],
];

export default function AtelierNoirSample() {
  useEffect(() => {
    const title = document.title;
    const description = document.querySelector('meta[name="description"]');
    const initialDescription = description?.getAttribute("content") ?? "";
    document.title = "Atelier Noir | Premium Website Sample";
    description?.setAttribute("content", "Atelier Noir is a premium fashion-house website sample created by Hardeep Singh.");
    return () => {
      document.title = title;
      description?.setAttribute("content", initialDescription);
    };
  }, []);

  return (
    <main className="atelier-site">
      <div className="atelier-portfolio-spine" aria-hidden="true"><span /></div>
      <header className="atelier-header">
        <a className="atelier-back atelier-portfolio-lockup" href="/" aria-label="Return to Hardeep Singh portfolio"><span className="atelier-portfolio-mark" aria-hidden="true"><ArrowLeft size={13} /></span><span><strong>Hardeep Singh</strong><small>Portfolio sample / 03</small></span></a>
        <div className="atelier-wordmark"><span /> Atelier Noir</div>
        <div className="atelier-static-nav" aria-label="Atelier Noir page sections">Collections · The house · Journal · Visit · Contact</div>
      </header>

      <section className="atelier-hero" aria-labelledby="atelier-title">
        <div className="atelier-hero-image" />
        <div className="atelier-hero-copy"><p>Portfolio sample 03 / Fashion-house direction</p><span>A new language of dressing</span><h1 id="atelier-title">Atelier<br />Noir</h1><h2>Form. <em>Fabric.</em> Identity.</h2><p>Concept direction for a fashion house: an editorial sequence where collection, material, and service move at a considered pace.</p><div className="atelier-static-actions"><span>Explore the collection ↓</span><span>Visit the house →</span></div></div>
        <div className="atelier-hero-side">Est. 2026</div>
      </section>

      <section className="atelier-proposition" aria-labelledby="atelier-proposition-title"><p className="atelier-index">02</p><div><p className="atelier-kicker">The proposition</p><h2 id="atelier-proposition-title">Designed<br />for <em>presence.</em></h2><p>We create modern garments through precise cuts, tactile materials, and quiet confidence. Nothing is added without purpose; nothing is left unconsidered.</p><span className="atelier-text-link">The discipline behind the form →</span></div><figure><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=88" alt="Model in a tailored black coat" /><figcaption>AW / 26 · Tailored silence<br /><strong>Made for the long view</strong></figcaption></figure></section>

      <section className="atelier-collection" aria-labelledby="atelier-collection-title"><header><p className="atelier-index">03</p><div><p className="atelier-kicker">The current edit</p><h2 id="atelier-collection-title">Pieces with<br /><em>staying power.</em></h2></div><p>Six propositions for the season, each considered from first line to final stitch.</p></header><div className="atelier-product-grid">{products.map(([number, category, title, price, material, image]) => <article key={title}><figure><img src={image} alt={title} /><figcaption>{number} · {material}</figcaption></figure><p>{category}</p><h3>{title}</h3><span>{price}</span><small>{material}</small></article>)}</div><p className="atelier-scroll-note">Scroll to explore</p></section>

      <section className="atelier-material" aria-labelledby="atelier-material-title"><div className="atelier-material-image" /><div><p className="atelier-index">04</p><p className="atelier-kicker">The material story</p><h2 id="atelier-material-title">Made to<br />be <em>felt.</em></h2><p>We start with the hand-feel. The rest follows.</p><div className="atelier-material-list"><article><b>01</b><strong>Wool</strong><span>Soft structure</span><p>A quiet architecture held close to the body.</p></article><article><b>02</b><strong>Silk</strong></article><article><b>03</b><strong>Leather</strong></article><article><b>04</b><strong>Cotton</strong></article></div></div></section>

      <section className="atelier-lookbook" aria-labelledby="atelier-lookbook-title"><header><p className="atelier-index">05</p><div><p className="atelier-kicker">Lookbook / autumn winter</p><h2 id="atelier-lookbook-title">Three movements in a study of line, volume, and deliberate colour.</h2></div></header><figure><img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1800&q=90" alt="Lookbook model in a concrete corridor" /><figcaption><span>01 / 03</span><h3>The long line</h3><p>Oxblood against concrete. A study in proportion.</p></figcaption></figure><div className="atelier-lookbook-note"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=88" alt="Tailored silhouette in an architectural room" /><span>Studio study / 02</span></div></section>

      <section className="atelier-house" aria-labelledby="atelier-house-title"><p className="atelier-index">06</p><div className="atelier-house-copy"><p className="atelier-kicker">The house</p><h2 id="atelier-house-title">A discipline<br />of <em>less.</em></h2><p>ATELIER NOIR exists for clothing that stays relevant beyond a single season. We work with considered production, long-lived materials, and an exacting respect for the body that will wear every piece.</p></div><div className="atelier-principles">{[["01", "Precision", "Proportion is considered until movement feels inevitable."], ["02", "Material", "Every fibre earns its place through touch and longevity."], ["03", "Longevity", "Clothes that receive a life, not simply a season."]].map(([number, title, copy]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

      <section className="atelier-journal" aria-labelledby="atelier-journal-title"><header><p className="atelier-index">07</p><div><p className="atelier-kicker">Notes from the house</p><h2 id="atelier-journal-title">A record of<br /><em>becoming.</em></h2></div></header><div>{journalNotes.map(([number, date, category, title, image]) => <article key={title}><img src={image} alt="" /><p>{number} · {date} · {category}</p><h3>{title}</h3><span>Read story →</span></article>)}</div></section>

      <section className="atelier-manifesto"><div className="atelier-manifesto-mark">AN</div><p className="atelier-index">08</p><div><p className="atelier-kicker">Worn with intention</p><h2>A house is held<br />by what it <em>refuses.</em></h2><p>We make space for a more deliberate relationship with clothing: fewer pieces, better made, kept close.</p></div></section>

      <section className="atelier-visit" aria-labelledby="atelier-visit-title"><header><p className="atelier-index">09</p><div><p className="atelier-kicker">Visit the house</p><h2 id="atelier-visit-title">Meet us<br />in <em>person.</em></h2><p>The sample imagines a flagship space as a slow, appointment-led part of the brand story.</p></div></header><div className="atelier-visit-grid"><div><span>Sample atelier</span><strong>18 Rue des Archives<br />Paris 75004, France</strong><span>Hours</span><strong>Tuesday–Saturday, 10:00–19:00</strong><span>Sample contact</span><strong>+33 1 84 80 11 24<br />studio@ateliernoir.sample</strong><p>Concept location →</p></div><div className="atelier-map-placeholder"><div className="atelier-map-mark">AN</div><p>Atelier Noir<br />Paris concept.</p><small>A demonstration location for this portfolio sample; the final address and mapping can be tailored to a future brand.</small></div></div></section>

      <section className="atelier-contact" aria-labelledby="atelier-contact-title"><header><p className="atelier-index">10</p><div><p className="atelier-kicker">Appointments & enquiries</p><h2 id="atelier-contact-title">Begin a<br /><em>conversation.</em></h2><p>This form treatment demonstrates a quieter, high-intent enquiry path for an appointment-led luxury brand.</p><span>studio@ateliernoir.sample · Sample contact</span></div></header><form aria-label="Atelier Noir sample enquiry form"><label>Name<input placeholder="Your name" disabled /></label><label>Email<input placeholder="you@example.com" disabled /></label><label>Phone<input placeholder="Optional" disabled /></label><label>Reason for contact<select defaultValue="" disabled><option value="">Select one</option></select></label><label>Preferred appointment date<input type="date" disabled /></label><label className="atelier-full-field">Message<textarea placeholder="How can we help?" rows={4} disabled /></label><p className="atelier-consent"><Check size={14} /> This static form is included to show the information hierarchy for a future appointment flow.</p><span className="atelier-submit-placeholder">Sample enquiry treatment →</span></form></section>

      <footer className="atelier-footer"><div><div className="atelier-footer-logo"><span /> Atelier Noir</div><p>Contemporary clothing shaped by timeless craftsmanship.</p></div><div><h3>Navigate</h3><span>Collections</span><span>The House</span><span>Journal</span><span>Visit</span></div><div><h3>Elsewhere</h3><span>Instagram</span><span>Pinterest</span><p>Notes, considered.</p><div className="atelier-newsletter">A private line from the house</div></div><div className="atelier-footer-bottom"><span>Atelier Noir · Portfolio concept</span><span>Designed with restraint. Made for movement.</span><span>Site direction — Hardeep Singh</span><span>Sample only · 2026</span></div></footer>
    </main>
  );
}
