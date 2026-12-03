import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import { products, services, brands, address, phone } from "../data/site";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  ShieldCheck,
  Handshake,
  Smile,
  Wrench,
  ShoppingBag,
  RefreshCw,
  Headphones,
  CheckCircle2,
  Star,
  MapPin,
  Phone as PhoneIcon,
} from "../components/Icons";
const slides = [
  {
    tag: "NEW & OLD MOBILE SALE · PURCHASE",
    title: "The right phone.<br/>The <em>right connection.</em>",
    text: "Explore smartphones, discover useful accessories and get reliable mobile support — all close to home.",
    btn: "Explore mobiles",
    to: "/products",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1500&q=90",
    label: "Find your next upgrade",
  },
  {
    tag: "MOBILE REPAIR & SUPPORT",
    title: "Care for your phone.<br/><em>Care for your day.</em>",
    text: "From screen concerns to software troubleshooting, get helpful support for the device you rely on.",
    btn: "Our services",
    to: "/services",
    image:
      "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=1500&q=90",
    label: "Helpful hands. Local service.",
  },
  {
    tag: "YOUR LOCAL MOBILE STORE",
    title: "Good devices.<br/><em>Good people.</em>",
    text: "Visit Jai Shree Telicom in Shiv Vihar, Karala Village for friendly guidance and everyday mobile needs.",
    btn: "Visit our store",
    to: "/contact",
    image:
      "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1500&q=90",
    label: "Right here in North West Delhi",
  },
];
const serviceIcons = [Wrench, ShoppingBag, RefreshCw, Headphones];
export default function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);
  const s = slides[slide];
  return (
    <>
      <section className="hero">
        <div
          className="hero-image"
          style={{ backgroundImage: `url(${s.image})` }}
        />
        <div className="hero-shade" />
        <div className="container hero-content" key={slide}>
          <div className="hero-copy">
            <span className="eyebrow pale">
              <i /> {s.tag}
            </span>
            <h1 dangerouslySetInnerHTML={{ __html: s.title }} />
            <p>{s.text}</p>
            <div className="hero-actions">
              <Link to={s.to} className="btn btn-yellow">
                {s.btn}
                <ArrowUpRight size={18} />
              </Link>
              <a
                href="https://wa.me/918527928750"
                target="_blank"
                rel="noreferrer"
                className="hero-quiet"
              >
                Chat on WhatsApp <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            {s.label}
          </div>
        </div>
        <div className="hero-controls">
          <button
            onClick={() =>
              setSlide((slide + slides.length - 1) % slides.length)
            }
            aria-label="Previous slide"
          >
            <ChevronLeft />
          </button>
          <div className="slide-count">
            <b>0{slide + 1}</b>
            <span />0{slides.length}
          </div>
          <button
            onClick={() => setSlide((slide + 1) % slides.length)}
            aria-label="Next slide"
          >
            <ChevronRight />
          </button>
        </div>
        <div className="hero-progress">
          <span style={{ width: `${((slide + 1) / slides.length) * 100}%` }} />
        </div>
      </section>
      <section className="trust-strip">
        <div className="container trust-grid">
          <div>
            <Smartphone />
            <b>New & old mobiles</b>
            <small>Sale & purchase</small>
          </div>
          <div>
            <Handshake />
            <b>Best price assurance</b>
            <small>Value that makes sense</small>
          </div>
          <div>
            <ShieldCheck />
            <b>Trusted service</b>
            <small>Support you can count on</small>
          </div>
          <div>
            <Smile />
            <b>Customer satisfaction</b>
            <small>Friendly local experience</small>
          </div>
        </div>
      </section>
      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-visual">
            <img
              src="https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=1000&q=85"
              alt="Modern smartphones on display"
            />
            <div className="visual-stamp">
              <b>JST</b>
              <span>
                YOUR LOCAL
                <br />
                MOBILE STORE
              </span>
            </div>
            <div className="visual-caption">Shiv Vihar · North West Delhi</div>
          </div>
          <div className="intro-copy">
            <SectionTitle
              eyebrow="A LITTLE ABOUT US"
              title="More than a mobile"
              accent="shop."
              description="A friendly local place for the devices that keep your world moving."
            />
            <p>
              Since 2026, Jai Shree Telicom has been serving Shiv Vihar, Karala
              Village and nearby communities with mobile sales, purchases,
              accessories and repair support.
            </p>
            <p>
              Whether you’re choosing a new smartphone, exploring a pre-owned
              device or need help with your current phone, our team is here to
              make the experience straightforward.
            </p>
            <Link className="text-link" to="/about">
              Get to know us <ArrowUpRight size={17} />
            </Link>
            <div className="mini-points">
              <span>
                <CheckCircle2 />
                Helpful guidance
              </span>
              <span>
                <CheckCircle2 />
                Local convenience
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="section products-section">
        <div className="container">
          <div className="section-head">
            <SectionTitle
              eyebrow="MADE FOR YOUR EVERYDAY"
              title="Find what you’re"
              accent="looking for."
              description="From your next upgrade to the little things that make it better."
            />
            <Link to="/products" className="text-link desktop-link">
              View all products <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="product-grid">
            {products.map((p, i) => (
              <Link to="/products" className="product-card" key={p.name}>
                <div className="product-photo">
                  <img src={p.image} alt={p.name} />
                  <span>0{i + 1}</span>
                  <i>
                    <ArrowUpRight />
                  </i>
                </div>
                <div className="product-info">
                  <small>{p.type}</small>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/products" className="text-link mobile-link">
            View all products <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionTitle
            eyebrow="HERE TO HELP"
            title="A little help goes"
            accent="a long way."
            description="Practical mobile services, with a local team ready to help."
          />
          <div className="service-grid">
            {services.slice(0, 4).map(([name, desc], i) => {
              const Icon = serviceIcons[i];
              return (
                <Link to="/services" className="service-card" key={name}>
                  <span className="service-icon">
                    <Icon />
                  </span>
                  <span className="service-number">0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <span className="service-arrow">
                    <ArrowUpRight />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="services-bottom">
            <span>Need something else? Tell us what your device needs.</span>
            <Link className="text-link" to="/services">
              Explore all services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="brand-section">
        <div className="container brand-head">
          <div>
            <span className="eyebrow pale">A WORLD OF CHOICE</span>
            <h2>
              Brands you <em>know.</em>
            </h2>
          </div>
          <p>
            We welcome enquiries across a wide range of popular mobile brands.
          </p>
        </div>
        <div className="brand-marquee">
          <div>
            {[...brands, ...brands].map((b, i) => (
              <span key={i}>
                {b}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="section why-section">
        <div className="container why-grid">
          <div>
            <SectionTitle
              eyebrow="WHY JAI SHREE TELICOM"
              title="Good service is"
              accent="personal."
              description="A mobile store should make choosing, buying and caring for your device feel easy."
            />
            <Link to="/about" className="text-link">
              Why customers visit us <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="why-list">
            <div>
              <span>01</span>
              <div>
                <h3>Local and accessible</h3>
                <p>
                  Conveniently located on Shiv Murti Road in Shiv Vihar Karala
                  Village.
                </p>
              </div>
            </div>
            <div>
              <span>02</span>
              <div>
                <h3>Options for every upgrade</h3>
                <p>
                  Explore new and old mobiles, across a wide range of brands.
                </p>
              </div>
            </div>
            <div>
              <span>03</span>
              <div>
                <h3>Support beyond the sale</h3>
                <p>
                  Get help with mobile repairs, software concerns and
                  accessories.
                </p>
              </div>
            </div>
            <div>
              <span>04</span>
              <div>
                <h3>Guidance without the jargon</h3>
                <p>
                  Talk through your needs and find a device that works for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section feedback-section">
        <div className="container feedback-wrap">
          <div>
            <span className="eyebrow">THE LOCAL DIFFERENCE</span>
            <h2>
              Your experience
              <br />
              means <em>everything.</em>
            </h2>
            <p>
              We want every visit to feel helpful, clear and welcoming. Have you
              visited us? We’d love to hear how we did.
            </p>
            <Link to="/contact" className="btn btn-navy">
              Share your feedback <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="feedback-card">
            <div className="quote-mark">“</div>
            <div className="stars">★★★★★</div>
            <h3>Have a good experience to share?</h3>
            <p>
              Your feedback helps our local business grow and helps neighbours
              discover our store.
            </p>
            <a
              href="https://www.google.com/search?q=Jai+Shree+Telicom+Delhi"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Find us on Google <ArrowUpRight size={16} />
            </a>
            <small>Customer review space · Add verified reviews here</small>
          </div>
        </div>
      </section>
      <section className="visit-section">
        <div className="container visit-inner">
          <div>
            <span className="eyebrow pale">COME SAY HELLO</span>
            <h2>
              We’re just around
              <br />
              <em>the corner.</em>
            </h2>
            <p>{address}</p>
            <a
              className="btn btn-yellow"
              href="https://www.google.com/maps/search/?api=1&query=Plot+No+56B+Shiv+Murti+Road+Shiv+Vihar+Karala+Village+Delhi+110081"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="visit-art">
            <div className="visit-circle">
              <MapPin />
              <span>
                JAI SHREE
                <br />
                <b>TELICOM</b>
              </span>
            </div>
            <div className="visit-label">SHIV VIHAR · DELHI 110081</div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
