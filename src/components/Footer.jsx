
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  MessageCircle,
} from "./Icons";

import { address, phone, email, brands } from "../data/site";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <>
      <footer className="editorial-footer">
        <div className="editorial-footer-top">
          <div className="container">
            <div className="editorial-eyebrow">
              <span className="editorial-dot" />
              YOUR EVERYDAY TECH DESTINATION
            </div>

            <h2 className="editorial-heading">
              GOOD TECH.
              <br />
              <span>GOOD CHOICE.</span>
              <sup>✳</sup>
            </h2>

            <div className="editorial-intro">
              <p>
                From your next smartphone to the little things that keep
                you connected — find it all at Jai Shree Telicom.
              </p>

              <a
                href="https://wa.me/918527928750"
                target="_blank"
                rel="noreferrer"
                className="editorial-cta"
              >
                LET'S TALK
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="editorial-divider" />

          <div className="editorial-footer-grid">
            <div className="editorial-brand">
              <div className="editorial-monogram">
                JS<span>T</span>
              </div>

              <h3>JAI SHREE TELICOM</h3>

              <p>
                Your local mobile store in Shiv Vihar, Delhi.
                New phones, pre-owned devices, accessories
                and friendly support.
              </p>

              <span className="editorial-location-tag">
                <MapPin size={14} />
                SHIV VIHAR, DELHI
              </span>
            </div>

            <div className="editorial-links">
              <span className="editorial-small-label">EXPLORE</span>
              <h4>Quick links</h4>

              {links.map(([label, path]) => (
                <Link to={path} key={path}>
                  {label}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>

            <div className="editorial-contact">
              <span className="editorial-small-label">SAY HELLO</span>
              <h4>Come visit us.</h4>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Jai+Shree+Telicom+Shiv+Vihar+Delhi"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={17} />
                {address}
              </a>

              <a href={`tel:${phone.replaceAll(" ", "")}`}>
                <Phone size={17} />
                {phone}
              </a>

              <a href={`mailto:${email}`}>
                <Mail size={17} />
                {email}
              </a>

              <a href="mailto:info@jaishreetelicom.shop">
                <Mail size={17} />
                info@jaishreetelicom.shop
              </a>
            </div>
          </div>

          <div className="editorial-brands">
            <span>BRANDS & DEVICES</span>
            <p>{brands.slice(0, 19).join("  ·  ")}</p>
          </div>

          <div className="editorial-bottom">
            <span>
              © {new Date().getFullYear()} JAI SHREE TELICOM
            </span>

            <span>BUILT AROUND YOUR CONNECTION. <b>✳</b></span>

            <a href="#root">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING CONTACT BUTTONS */}
      <div className="floating-actions">
        <a
          href={`tel:${phone.replaceAll(" ", "")}`}
          className="floating-btn floating-call"
          aria-label="Call Jai Shree Telicom"
          title="Call Us"
        >
          <Phone size={22} />
        </a>

        <a
          href="https://wa.me/918527928750"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn floating-whatsapp"
          aria-label="Chat with us on WhatsApp"
          title="WhatsApp Us"
        >
          <MessageCircle size={23} />
        </a>
      </div>
    </>
  );
}
