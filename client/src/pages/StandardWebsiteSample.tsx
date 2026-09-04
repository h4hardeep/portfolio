/** Complete ForgeFit recreation based on the sample supplied by the portfolio owner. */
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dumbbell,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import "./standard-website-sample.css";

const programs = [
  ["Strength Training", "Build strength, improve technique, and follow a structured approach that meets you where you are."],
  ["Personal Training", "Custom coaching matched to your goals, experience, and the schedule you can actually maintain."],
  ["Functional Fitness", "Improve mobility, balance, coordination, endurance, and confidence in everyday movement."],
  ["Cardio Conditioning", "Build stamina through well-programmed cardio sessions and focused interval training."],
  ["Weight Loss Program", "Pair training, accountability, and sustainable habits for steady, healthy progress."],
  ["Group Fitness Classes", "Train alongside others in focused, instructor-led sessions that keep energy high."],
];

const plans = [
  { name: "Basic", price: "₹999", period: "/ month", audience: "Independent gym users", features: ["Gym-floor access", "Cardio area", "Locker access"] },
  { name: "Standard", price: "₹1,499", period: "/ month", audience: "Extra guidance & community", features: ["Everything in Basic", "Group classes", "Monthly fitness assessment"], featured: true },
  { name: "Premium", price: "₹2,499", period: "/ month", audience: "Personalized support", features: ["Everything in Standard", "2 PT sessions / month", "Nutrition guidance"] },
  { name: "Day Pass", price: "₹299", period: "/ day", audience: "Visitors & travellers", features: ["One-day access", "Basic orientation", "Gym-floor access"] },
];

const faqs = [
  ["Is there a joining fee?", "We keep joining details clear. Speak with the team for the latest fee and current offers before enrolling."],
  ["Can beginners join?", "Absolutely. The team can help you choose a beginner-friendly program and build confidence from your first session."],
  ["Do you offer a free trial?", "Yes. Book a first visit and the team will help you experience the space before choosing a plan."],
  ["Can I pause or cancel a membership?", "Membership options can be discussed with the front-desk team so you can choose what fits your routine."],
  ["Are personal-training sessions included?", "Premium memberships include two PT sessions each month. Additional sessions can be arranged separately."],
  ["Do you provide discounts?", "Seasonal offers and community promotions may be available. Contact the gym for current details."],
];

const coaches = [
  ["AR", "Head Strength Coach", "Amara Reed", "8 years coaching", "Strength & muscle building."],
  ["NS", "Personal Trainer", "Nico Shah", "6 years coaching", "Weight loss & habits."],
  ["KV", "Functional Fitness Coach", "Kira Vale", "5 years coaching", "Mobility & performance."],
  ["PM", "Group Class Instructor", "Priya Mehra", "4 years coaching", "HIIT & group motivation."],
];

const timetable = [
  ["6:30 AM", "Strength Basics", "HIIT", "Strength Basics", "HIIT", "Full Body", "Yoga"],
  ["8:00 AM", "Personal Training", "Functional Fitness", "Personal Training", "Functional Fitness", "Mobility", "Group Training"],
  ["6:00 PM", "Group Training", "Core & Conditioning", "Strength Circuit", "Core & Conditioning", "HIIT", "Open Training"],
  ["7:30 PM", "Open Training", "Personal Training", "Open Training", "Personal Training", "Stretching", "Closed"],
];

const galleryImages = [
  ["Gym floor", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85"],
  ["Together, on purpose", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85"],
  ["Equipment", "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85"],
  ["Coaching", "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85"],
  ["Focus", "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=85"],
  ["Momentum", "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85"],
];

function SampleButton({ children, className = "", href = "#contact" }: { children: React.ReactNode; className?: string; href?: string }) {
  return <a className={`forge-button ${className}`} href={href}>{children}<ArrowRight size={16} aria-hidden="true" /></a>;
}

export default function StandardWebsiteSample() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const originalTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const originalDescription = description?.getAttribute("content") ?? "";
    document.title = "ForgeFit Athletics | Standard Website Sample";
    description?.setAttribute("content", "ForgeFit Athletics is a complete standard website sample for a fitness business, created by Hardeep Singh.");
    return () => {
      document.title = originalTitle;
      description?.setAttribute("content", originalDescription);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

  return (
    <main className="forge-site">
      <div className="forge-portfolio-spine" aria-hidden="true"><span /></div>
      <header className="forge-site-header">
        <a className="forge-portfolio-back forge-portfolio-lockup" href="/" aria-label="Return to Hardeep Singh portfolio"><span className="forge-portfolio-mark" aria-hidden="true"><ArrowLeft size={13} /></span><span><strong>Hardeep Singh</strong><small>Portfolio sample / 02</small></span></a>
        <a className="forge-logo" href="#top" onClick={closeMenu}>FORGE<span>FIT</span></a>
        <nav className="forge-desktop-nav" aria-label="ForgeFit primary navigation">
          {["Home", "About", "Programs", "Plans", "Coaches", "Schedule", "Gallery", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
        <a className="forge-header-cta" href="#contact">Book a free trial <ArrowRight size={14} /></a>
        <button className="forge-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        {menuOpen && <nav className="forge-mobile-nav" aria-label="ForgeFit mobile navigation">
          {["Home", "About", "Programs", "Plans", "Coaches", "Schedule", "Gallery", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a href="#contact" onClick={closeMenu}>Book a free trial <ArrowRight size={14} /></a>
        </nav>}
      </header>

      <section id="top" className="forge-hero-full" aria-labelledby="forge-hero-title">
        <div className="forge-hero-overlay" aria-hidden="true" />
        <div className="forge-hero-grid" aria-hidden="true" />
        <div className="forge-hero-content">
          <p className="forge-micro"><span /> Train hard. Live strong.</p>
          <h1 id="forge-hero-title">Build a<br /><em>stronger</em><br />version.</h1>
          <p>Train with purpose, stay consistent, and become part of a supportive fitness community at <strong>ForgeFit Athletics.</strong></p>
          <p className="forge-portfolio-annotation"><span>Design note</span> A conversion-first service layout that uses training energy, clear choices, and calm information hierarchy to guide an enquiry.</p>
          <div className="forge-hero-actions"><SampleButton>Book a free trial</SampleButton><SampleButton className="forge-button-outline" href="#plans">View plans</SampleButton></div>
          <div className="forge-hero-points"><span>Modern equipment</span><i /> <span>Certified trainers</span><i /> <span>Supportive community</span></div>
        </div>
        <div className="forge-scroll-prompt"><span /> Scroll to explore</div>
        <p className="forge-hero-caption">For the focused <b /></p>
      </section>

      <section id="about" className="forge-about" aria-labelledby="forge-about-title">
        <div className="forge-section-index">01</div>
        <div className="forge-section-heading"><p className="forge-micro forge-micro-dark">The ForgeFit difference</p><h2 id="forge-about-title">Your training ground.</h2></div>
        <p className="forge-section-lead">A practical, welcoming gym experience where proper coaching and a consistent routine matter more than hype.</p>
        <div className="forge-about-story"><p className="forge-micro forge-micro-dark">The standard</p><h3>Technique first. Then tempo.</h3><p>ForgeFit is a welcoming fitness space designed for people at every stage of their journey. Whether you are starting from zero, improving your strength, preparing for a competition, or simply building healthier habits, our team provides the environment, coaching, and motivation to help you stay consistent.</p></div>
        <div className="forge-value-grid">
          {["Modern equipment|Quality strength, cardio, and functional-training equipment.", "Expert guidance|Trainers who help members exercise safely and effectively.", "Friendly community|A positive environment where members encourage one another.", "Flexible training|Options for beginners, regular gym users, and athletes."].map((value, index) => {
            const [title, text] = value.split("|");
            return <article key={title}><span>0{index + 1}</span><h4>{title}</h4><p>{text}</p></article>;
          })}
        </div>
        <div className="forge-stat-strip">{[["500+", "Active members"], ["8", "Certified trainers"], ["12", "Training programs"], ["10+", "Years serving community"]].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
        <p className="forge-about-close">One focused room. One consistent standard. Better work, session after session.</p>
      </section>

      <section id="programs" className="forge-programs" aria-labelledby="forge-programs-title">
        <div className="forge-program-head"><span>02</span><div><p className="forge-micro">Built around your goals</p><h2 id="forge-programs-title">Programs with a purpose.</h2></div><p>Choose the training format that fits the season you are in—then use it as a platform for consistent progress.</p></div>
        <div className="forge-program-grid">{programs.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="#contact">Ask about this program <ArrowRight size={15} /></a></article>)}</div>
      </section>

      <section id="plans" className="forge-plans" aria-labelledby="forge-plans-title">
        <div className="forge-plan-heading"><span>03</span><div><p className="forge-micro forge-micro-dark">Membership, made clear</p><h2 id="forge-plans-title">Pick your pace.</h2></div><p>Straightforward sample plans, so visitors can compare what they need without hunting through fine print.</p></div>
        <div className="forge-plan-grid">{plans.map((plan) => <article className={plan.featured ? "forge-plan forge-plan-featured" : "forge-plan"} key={plan.name}>
          {plan.featured && <span className="forge-popular">Most popular</span>}<h3>{plan.name}</h3><p className="forge-price">{plan.price}<small>{plan.period}</small></p><p>{plan.audience}</p><ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><a href="#contact">Choose this plan <ArrowRight size={15} /></a>
        </article>)}</div>
        <p className="forge-plan-disclaimer">Prices, inclusions, and joining fees may vary. Contact the gym for the latest details before joining.</p>
        <div className="forge-faq-wrap"><div><p className="forge-micro forge-micro-dark">Plan notes</p><h3>The details that matter.</h3></div><div className="forge-faqs">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div>
      </section>

      <section id="coaches" className="forge-coaches" aria-labelledby="forge-coaches-title">
        <div className="forge-coach-heading"><span>04</span><div><p className="forge-micro">The coaching team</p><h2 id="forge-coaches-title">Guidance you can use.</h2></div><p>Meet a coaching team that sees the details: confident movement, repeatable sessions, and progress that lasts beyond a good week.</p></div>
        <div className="forge-coach-grid">{coaches.map(([initials, role, name, years, speciality], index) => <article key={name}><span>Profile 0{index + 1}</span><div className="forge-coach-initials">{initials}</div><p className="forge-coach-role">{role}</p><h3>{name}</h3><div className="forge-coach-meta"><span>{years}</span><span>Certified coach</span></div><p>{speciality} Clear cues, practical programming, and a training plan you can keep showing up for.</p></article>)}</div>
      </section>

      <section id="schedule" className="forge-schedule" aria-labelledby="forge-schedule-title">
        <div className="forge-schedule-top"><span>05</span><div><p className="forge-micro forge-micro-dark">Hours & classes</p><h2 id="forge-schedule-title">Make time. Keep it.</h2></div><p>The schedule is formatted to stay practical on mobile and simple to update when class times change.</p></div>
        <div className="forge-schedule-layout"><div className="forge-hours"><h3>Gym hours</h3><div><span>Monday — Friday</span><strong>5:30 AM – 10:00 PM</strong></div><div><span>Saturday</span><strong>6:00 AM – 9:00 PM</strong></div><div><span>Sunday</span><strong>7:00 AM – 2:00 PM</strong></div><p>Holiday and public-event hours are shared on Instagram and at the front desk.</p></div><div className="forge-table-wrap"><div className="forge-table-head"><div><h3>Class timetable</h3><p>Weekly rhythm</p></div><small>Swipe horizontally on smaller screens</small></div><table><thead><tr>{["Time", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((head) => <th key={head}>{head}</th>)}</tr></thead><tbody>{timetable.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`} className={index === 0 ? "forge-time" : ""}>{cell}</td>)}</tr>)}</tbody></table><p>Class availability may change. Visitors should contact the gym before attending a specific class.</p></div></div>
      </section>

      <section id="gallery" className="forge-gallery" aria-labelledby="forge-gallery-title">
        <div className="forge-gallery-heading"><span>06</span><div><p className="forge-micro">The room, in motion</p><h2 id="forge-gallery-title">See the work happen.</h2></div><p>A visual framework for interiors, focused training, coaching moments, and the energy of a shared routine.</p></div>
        <div className="forge-gallery-grid">{galleryImages.map(([label, source], index) => <figure key={label} className={`forge-gallery-item forge-gallery-item-${index + 1}`}><img src={source} alt={`${label} at ForgeFit Athletics`} /><figcaption>{label}</figcaption></figure>)}</div>
      </section>

      <section className="forge-cta-band" aria-labelledby="forge-cta-title"><div><p className="forge-micro"><span /> Your first step starts today</p><h2 id="forge-cta-title">Show up for<br />the next rep.</h2></div><div><p>Visit ForgeFit Athletics, speak with the team, and discover a training plan that matches your goals. Start with one session that feels doable, then build from there.</p><div><SampleButton>Book a free trial</SampleButton><a href="tel:+912240006700"><Phone size={15} />Call the gym</a><a href="https://wa.me/919000067000" target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a></div></div></section>

      <section id="contact" className="forge-contact" aria-labelledby="forge-contact-title">
        <div className="forge-contact-heading"><span>07</span><div><p className="forge-micro forge-micro-dark">Book your first visit</p><h2 id="forge-contact-title">Let’s build a routine.</h2><p>Tell us what you are working toward and we will help you plan a confident first session.</p></div></div>
        <div className="forge-contact-layout"><div className="forge-contact-info"><h3>ForgeFit Athletics</h3><p className="forge-address">43 Forge Lane, West District.</p><a href="tel:+912240006700"><Phone size={17} /><span>Phone<strong>+91 22 4000 6700</strong></span></a><a href="https://wa.me/919000067000" target="_blank" rel="noreferrer"><MessageCircle size={17} /><span>WhatsApp<strong>+91 90000 67000</strong></span></a><a href="mailto:hello@forgefitathletics.in"><Mail size={17} /><span>Email<strong>hello@forgefitathletics.in</strong></span></a><div><MapPin size={17} /><span>Training floor<strong>Mumbai, India</strong></span></div><a className="forge-directions" href="https://maps.google.com" target="_blank" rel="noreferrer">Get directions <ArrowRight size={15} /></a></div>
          <form className="forge-form" onSubmit={submitEnquiry}><label>Your name *<input placeholder="Name" required /></label><label>Phone or email *<input placeholder="How can we reach you?" required /></label><label>Preferred program<select defaultValue=""><option value="" disabled>Choose a program</option>{programs.map(([program]) => <option key={program}>{program}</option>)}{plans.map((plan) => <option key={plan.name}>{plan.name} plan</option>)}</select></label><label>Preferred visit date<input type="date" /></label><label>Tell us what you are working toward<textarea placeholder="I’d like to improve..." rows={4} /></label><label className="forge-consent"><input type="checkbox" required /><span>I agree to be contacted about this enquiry and understand the team will respond using the contact details I provide.</span></label><button type="submit">Request your visit <ArrowRight size={16} /></button></form>
        </div>
      </section>

      <footer className="forge-footer-full"><div><a className="forge-logo" href="#top">FORGE<span>FIT</span></a><p>Disciplined training. Practical coaching. A supportive room where you can put in consistent work.</p><div className="forge-socials"><a href="#top" aria-label="Instagram placeholder"><Instagram size={17} /></a><a href="#top" aria-label="Facebook placeholder">f</a></div></div><div><h3>Explore</h3>{["About", "Programs", "Plans", "Coaches"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div><div><h3>Programs</h3>{programs.slice(0, 4).map(([program]) => <a key={program} href="#programs">{program}</a>)}</div><div><h3>Opening hours</h3><p>Monday — Friday<br /><strong>5:30 AM – 10:00 PM</strong></p><p>Saturday<br /><strong>6:00 AM – 9:00 PM</strong></p><p>Sunday<br /><strong>7:00 AM – 2:00 PM</strong></p></div><div className="forge-footer-bottom"><span>ForgeFit Athletics · Portfolio concept</span><span>All training and health information is provided for general purposes. Consult a qualified professional before beginning a new exercise program.</span><span>Portfolio sample / UX system: Hardeep Singh</span></div></footer>
    </main>
  );
}
