
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import { products, services, brands, address } from "../data/site";
import { Plus, Minus } from "lucide-react";

import img11 from "../assets/img11.jpeg";
import img10 from "../assets/img10.jpeg";
import img2 from "../assets/img2.jpeg";
import img5 from "../assets/img5.jpeg";
import img9 from "../assets/img9.jpeg";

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
  MapPin,
  
} from "../components/Icons";

const slides = [
  {
    tag: "NEW & OLD MOBILE SALE · PURCHASE",
    title: "The right phone.<br/>The <em>right connection.</em>",
    text: "Explore smartphones, discover useful accessories and get reliable mobile support — all close to home.",
    btn: "Explore mobiles",
    to: "/products",
    image:
      img11,
    label: "Find your next upgrade",
  },
  {
    tag: "MOBILE REPAIR & SUPPORT",
    title: "Care for your phone.<br/><em>Care for your day.</em>",
    text: "From screen concerns to software troubleshooting, get helpful support for the device you rely on.",
    btn: "Our services",
    to: "/services",
    image:
      img10,
    label: "Helpful hands. Local service.",
  },
  {
    tag: "YOUR LOCAL MOBILE STORE",
    title: "Good devices.<br/><em>Good people.</em>",
    text: "Visit Jai Shree Telicom in Shiv Vihar, Karala Village for friendly guidance and everyday mobile needs.",
    btn: "Visit our store",
    to: "/contact",
    image:
      img5,
    label: "Right here in North West Delhi",
  },
];

const faqs = [
  {
    question: "What products are available at Jai Shree Telicom?",
    answer:
      "We offer a wide range of mobile phones, smartphones, accessories, chargers, earphones and other telecom products.",
  },
  {
    question: "Do you provide the latest smartphones?",
    answer:
      "Yes! We keep updating our collection with the latest smartphones from popular brands so you can explore different models.",
  },
  {
    question: "Can I buy or sell old mobile phones?",
    answer:
      "Yes! We deal in new and old mobile phones. Visit our store to discuss available options and get more information.",
  },
  {
    question: "Are mobile accessories available?",
    answer:
      "Absolutely! You can enquire about mobile covers, screen protectors, chargers, cables, earphones and other accessories.",
  },
  {
    question: "Do you provide mobile repair services?",
    answer:
      "We provide mobile support and repair-related assistance. Contact us or visit our store to discuss your device's issue.",
  },
  {
    question: "Can you help me choose the right smartphone?",
    answer:
      "Of course! Our team can help you explore options based on your budget, preferences and requirements.",
  },
  {
    question: "Where is Jai Shree Telicom located?",
    answer:
      "We are located at Shiv Murti Road, Shiv Vihar, Karala Village, Delhi 110081.",
  },
  {
    question: "How can I contact Jai Shree Telicom?",
    answer:
      "You can contact our team through the Contact page or visit our store for assistance.",
  },
];

const serviceIcons = [Wrench, ShoppingBag, RefreshCw, Headphones];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 6500);

    return () => clearInterval(t);
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const s = slides[slide];

  return (
    <>
      {/* HERO */}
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

        

        
      </section>

      {/* TRUST STRIP */}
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

      {/* ABOUT INTRO */}
      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-visual">
            <img
              src={img9}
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

            <div className="visual-caption">
              Shiv Vihar · North West Delhi
            </div>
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

      {/* PRODUCTS */}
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

      {/* SERVICES */}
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
            <span>
              Need something else? Tell us what your device needs.
            </span>

            <Link className="text-link" to="/services">
              Explore all services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* BRANDS */}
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

      {/* WHY CHOOSE US */}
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

      {/* FEEDBACK */}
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
              We want every visit to feel helpful, clear and welcoming. Have
              you visited us? We’d love to hear how we did.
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

      {/* VISIT STORE */}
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

            <div className="visit-label">
              SHIV VIHAR · DELHI 110081
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative overflow-hidden bg-[#071B38] px-5 py-20 sm:px-8 lg:px-16">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-red-500/10 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-yellow-400/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Got Questions?
            </span>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Frequently Asked
              <span className="mt-2 block text-yellow-400">
                Questions
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100/65 sm:text-base">
              Everything you need to know about Jai Shree Telicom, our
              products and services.
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-yellow-400/60 bg-[#10294B] shadow-[0_15px_45px_rgba(0,0,0,0.18)]"
                      : "border-white/10 bg-white/[0.04] hover:border-red-400/40 hover:bg-white/[0.07]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left sm:px-7"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black sm:flex ${
                          isOpen
                            ? "bg-yellow-400 text-[#071B38]"
                            : "bg-white/10 text-yellow-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-sm font-bold leading-6 transition-colors sm:text-base ${
                          isOpen ? "text-yellow-400" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-red-500 text-white"
                          : "bg-white/10 text-yellow-400 group-hover:bg-red-500 group-hover:text-white"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/10 px-5 pb-6 pt-5 sm:ml-[4.25rem] sm:px-7 sm:pt-5">
                        <p className="text-sm leading-7 text-blue-100/70">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <p className="text-sm text-blue-100/60">
              Still have questions?
            </p>

            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-3 rounded-full bg-red-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:shadow-red-500/40"
            >
              Contact Our Team
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTA />
    </>
  );
}
