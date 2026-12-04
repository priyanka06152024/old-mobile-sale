
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight, Mail } from "./Icons";
import { phone } from "../data/site";
import logo from "../assets/logo-cropped.webp";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Products", "/products"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

const announcements = [
  {
    icon: Phone,
    text: "+91 85279 28750",
    href: "tel:+918527928750",
  },
  {
    icon: Mail,
    text: "Jaishreetelicomdelhi@gmail.com",
    href: "mailto:Jaishreetelicomdelhi@gmail.com",
  },
  {
    icon: Mail,
    text: "Info@jaishreetelicom.shop",
    href: "mailto:Info@jaishreetelicom.shop",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="topbar">
        <div className="announcement-track">
          {[0, 1, 2, 3].map((group) => (
            <div className="announcement-group" key={group}>
              {announcements.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.href}
                    className="announcement-item"
                    key={`${group}-${index}`}
                    tabIndex={group === 0 ? 0 : -1}
                  >
                    <Icon size={13} />
                    <span>{item.text}</span>
                    <i />
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="header">
        <div className="container nav-wrap">
          <Link to="/" className="brand">
            <img src={logo} alt="Jai Shree Telicom logo" />

            <span>
              <b>JAI SHREE</b>
              <small>TELICOM · DELHI</small>
            </span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>

          <nav className={open ? "nav open" : "nav"}>
            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setOpen(false)}
              >
                {name}
              </NavLink>
            ))}

            <a
              className="nav-cta"
              href="https://wa.me/918527928750"
              target="_blank"
              rel="noreferrer"
            >
              Let’s Talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
