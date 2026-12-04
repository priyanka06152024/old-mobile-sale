
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";

import img1 from "../assets/img1.jpeg";
import img9 from "../assets/img9.jpeg";
import img11 from "../assets/img11.jpeg";
import img10 from "../assets/img10.jpeg";
import img2 from "../assets/img2.jpeg";
import img5 from "../assets/img5.jpeg";

import {
  products,
  services,
  brands,
  address,
  phone,
  email,
} from "../data/site";

import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock3,
  Smartphone,
  ShieldCheck,
  Handshake,
  Smile,
  Wrench,
  Settings,
  ShoppingBag,
  RefreshCw,
  Headphones,
  MessageCircle,
} from "../components/Icons";

// Reusable image hero for all inner pages
function PageHero({ eyebrow, title, accent, desc, image, imageAlt }) {
  return (
    <section className="page-hero page-hero-image">
      <img
        className="page-hero-bg"
        src={image}
        alt={imageAlt || ""}
        aria-hidden="true"
      />

      <div className="page-hero-overlay" />

      <div className="container page-hero-content">
        <span className="eyebrow pale">{eyebrow}</span>

        <h1>
          {title}
          <br />
          <em>{accent}</em>
        </h1>

        <p>{desc}</p>

        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          {eyebrow}
        </div>
      </div>
    </section>
  );
}

// ABOUT PAGE
export function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT JAI SHREE TELICOM"
        title="A local store."
        accent="A personal touch."
        desc="Here for your everyday mobile needs, right in the heart of Shiv Vihar, Delhi."
        image={img11}
        imageAlt="Smartphones in a mobile shop"
      />

      <section className="section">
        <div className="container intro-grid about-grid">
          <div className="intro-visual">
            <img src={img11} alt="Smartphones in a mobile shop" />

            <div className="visual-stamp">
              <b>2026</b>
              <span>
                HERE FOR
                <br />
                YOUR NEEDS
              </span>
            </div>
          </div>

          <div className="intro-copy">
            <SectionTitle
              eyebrow="OUR STORY"
              title="Keeping you"
              accent="connected."
            />

            <p>
              Since 2026, Jai Shree Telicom Delhi has been a neighbourhood
              destination for mobile phones, accessories and repair support.
              Located on Shiv Murti Road in Shiv Vihar Karala Village, we serve
              customers from Shiv Vihar, Karawal Nagar and nearby North West
              Delhi communities.
            </p>

            <p>
              We believe buying or caring for a phone should feel simple. From
              exploring new and pre-owned mobiles to getting help with screen or
              software concerns, our aim is to offer useful options and
              approachable service.
            </p>

            <p>
              Drop in, tell us what you need and let’s find the right way
              forward for your device.
            </p>

            <Link className="text-link" to="/contact">
              Plan your visit <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT MATTERS TO US"
            title="The things we"
            accent="stand by."
            center
          />

          <div className="value-grid">
            {[
              [
                "Friendly guidance",
                "Clear, approachable help so you can make a confident choice.",
                Handshake,
              ],
              [
                "Useful options",
                "Mobile choices and accessories for different needs and budgets.",
                Smartphone,
              ],
              [
                "Reliable support",
                "Practical assistance for common device and software concerns.",
                ShieldCheck,
              ],
              [
                "Customer first",
                "A welcoming experience, before and after your purchase.",
                Smile,
              ],
            ].map(([t, d, I], i) => (
              <div className="value-card" key={t}>
                <span>0{i + 1}</span>
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

// PRODUCTS PAGE
export function Products() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS & BRANDS"
        title="Your next upgrade"
        accent="starts here."
        desc="Explore new and pre-owned phones, plus everyday accessories for your devices."
        image={img1}
        imageAlt="Mobile phones and smartphone collection"
      />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="EXPLORE OUR RANGE"
            title="Find your"
            accent="everyday essential."
            description="Availability changes — contact us to ask about a specific model or product."
          />

          <div className="product-grid inner-products">
            {products.map((p, i) => (
              <div className="product-card" key={p.name}>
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

                  <a
                    className="text-link"
                    href="https://wa.me/918527928750"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ask availability <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <SectionTitle
            eyebrow="BRANDS WE WELCOME"
            title="A wide world of"
            accent="mobile brands."
            description="Ask us about your preferred brand or model."
            center
          />

          <div className="all-brands">
            {brands.map((b, i) => (
              <span key={b}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

// SERVICES PAGE
export function Services() {
  const icons = [
    Wrench,
    Settings,
    ShoppingBag,
    RefreshCw,
    Headphones,
    MessageCircle,
  ];

  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Mobile help, made"
        accent="more approachable."
        desc="From finding a new phone to getting help with the one you own, we're here to help."
        image={img10}
        imageAlt="Mobile phone repair and support"
      />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="HOW WE CAN HELP"
            title="Support for your"
            accent="mobile life."
            description="Talk to our team about your device and the support you need."
          />

          <div className="service-grid services-page-grid">
            {services.map(([name, desc], i) => {
              const I = icons[i];

              return (
                <div className="service-card" key={name}>
                  <span className="service-icon">
                    <I />
                  </span>

                  <span className="service-number">0{i + 1}</span>

                  <h3>{name}</h3>
                  <p>{desc}</p>

                  <a
                    className="service-arrow"
                    href="https://wa.me/918527928750"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Enquire about ${name}`}
                  >
                    <ArrowUpRight />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container split-note">
          <div>
            <span className="eyebrow">NEED A HAND?</span>

            <h2>
              Tell us what’s
              <br />
              <em>going on.</em>
            </h2>
          </div>

          <div>
            <p>
              Every device issue is different. Share your phone model and what
              you’re experiencing so our team can guide you on the next step.
              Service availability and repair estimates are confirmed after
              checking the device.
            </p>

            <a
              href="https://wa.me/918527928750"
              target="_blank"
              rel="noreferrer"
              className="btn btn-navy"
            >
              Enquire on WhatsApp <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

// GALLERY PAGE
export function Gallery() {
  const imgs = [
    ["Smartphone collection", img1],
    ["Mobile technology", img9],
    ["Everyday accessories", img11],
    ["Mobile repair", img10],
    ["Audio essentials", img2],
    ["Modern devices", img5],
  ];

  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title="A closer look at"
        accent="mobile life."
        desc="A visual collection of the devices, accessories and services we love. Visit us to see our current in-store range."
        image={img9}
        imageAlt="Mobile technology and devices"
      />

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {imgs.map(([t, img], i) => (
              <div className={`gallery-item gallery-${i + 1}`} key={t}>
                <img src={img} alt={t} />

                <div>
                  <small>0{i + 1} / JAI SHREE TELICOM</small>
                  <h3>{t}</h3>
                </div>
              </div>
            ))}
          </div>

          <p className="gallery-disclaimer">
            Lifestyle imagery is used for illustration. Store and product
            photographs can be added here as they become available.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}

// CONTACT PAGE
export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="We’d love to"
        accent="hear from you."
        desc="Questions about a phone, an accessory or a repair? Get in touch or visit our store."
        image={img5}
        imageAlt="Modern mobile devices"
      />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <SectionTitle
              eyebrow="GET IN TOUCH"
              title="Let’s talk"
              accent="mobile."
              description="Reach out using the details below. We’ll be happy to point you in the right direction."
            />

            <div className="contact-cards">
              <a href={`tel:${phone.replaceAll(" ", "")}`}>
                <span>
                  <Phone />
                </span>

                <div>
                  <small>CALL US</small>
                  <b>{phone}</b>
                </div>

                <ArrowUpRight />
              </a>

              <a href={`mailto:${email}`}>
                <span>
                  <Mail />
                </span>

                <div>
                  <small>EMAIL US</small>
                  <b>{email}</b>
                </div>

                <ArrowUpRight />
              </a>

              <div>
                <span>
                  <MapPin />
                </span>

                <div>
                  <small>VISIT OUR STORE</small>
                  <b>{address}</b>
                </div>
              </div>

              <div>
                <span>
                  <Clock3 />
                </span>

                <div>
                  <small>OPENING HOURS</small>
                  <b>Please call to confirm today’s timings</b>
                </div>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();

              const d = new FormData(e.currentTarget);

              const msg = `Hello Jai Shree Telicom!
Name: ${d.get("name")}
Phone: ${d.get("phone")}
Interested in: ${d.get("interest")}
Message: ${d.get("message")}`;

              window.open(
                `https://wa.me/918527928750?text=${encodeURIComponent(msg)}`,
                "_blank"
              );
            }}
          >
            <span className="eyebrow">SEND AN ENQUIRY</span>

            <h3>How can we help?</h3>

            <p>
              Fill in a few details and continue the conversation on WhatsApp.
            </p>

            <label>
              Your name
              <input name="name" required placeholder="Enter your name" />
            </label>

            <label>
              Phone number
              <input
                name="phone"
                required
                type="tel"
                placeholder="Your contact number"
              />
            </label>

            <label>
              What are you looking for?
              <select name="interest">
                <option>New mobile</option>
                <option>Old mobile sale / purchase</option>
                <option>Mobile repair</option>
                <option>Accessories</option>
                <option>Other enquiry</option>
              </select>
            </label>

            <label>
              Your message
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us a little more..."
              />
            </label>

            <button className="btn btn-navy" type="submit">
              Continue on WhatsApp <ArrowUpRight />
            </button>

            <small className="form-note">
              This form opens WhatsApp with your enquiry. No details are stored
              on this website.
            </small>
          </form>
        </div>
      </section>

      <section className="map-section">
        <div className="container map-wrap">
          <div>
            <span className="eyebrow">FIND OUR STORE</span>

            <h2>
              Right here in
              <br />
              <em>Shiv Vihar.</em>
            </h2>

            <p>{address}</p>

            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Plot+No+56B+Shiv+Murti+Road+Shiv+Vihar+Karala+Village+Delhi+110081"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <ArrowUpRight />
            </a>
          </div>

          <iframe
            title="Jai Shree Telicom location map"
            src="https://www.google.com/maps?q=Shiv%20Murti%20Road%20Shiv%20Vihar%20Karala%20Village%20Delhi%20110081&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <CTA />
    </>
  );
}
