import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight } from "./Icons";
import { address, phone, email, brands } from "../data/site";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-mark">
              JST<span>✦</span>
            </div>
            <h3>
              Stay connected.
              <br />
              <em>Stay confident.</em>
            </h3>
            <p>
              Your local destination for new and old mobiles, accessories and
              mobile support in Shiv Vihar, Delhi.
            </p>
            <a
              className="text-link light"
              href="https://wa.me/918527928750"
              target="_blank"
              rel="noreferrer"
            >
              Chat with our team <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/about">About us</Link>
              <Link to="/products">Products & brands</Link>
              <Link to="/services">Our services</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div className="footer-contact">
            <h4>Visit our store</h4>
            <p>
              <MapPin />
              {address}
            </p>
            <a href={`tel:${phone.replaceAll(" ", "")}`}>
              <Phone />
              {phone}
            </a>
            <a href={`mailto:${email}`}>
              <Mail />
              {email}
            </a>
            <a href="mailto:info@jaishreetelicom.shop">
              <Mail />
              Info@jaishreetelicom.shop
            </a>
          </div>
        </div>
        <div className="footer-brands">
          <span>BRANDS WE WELCOME</span>
          <p>{brands.slice(0, 19).join("  ·  ")}</p>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Jai Shree Telicom. All rights reserved.
          </span>
          <span>Made for your everyday connection.</span>
        </div>
      </div>
    </footer>
  );
}
