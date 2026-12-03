import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight } from "./Icons";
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
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            {" "}
            <span className="live-dot" /> Your neighbourhood mobile destination
            · Shiv Vihar, Delhi
          </span>
          <a href={`tel:${phone.replaceAll(" ", "")}`}>
            <Phone size={13} /> {phone}
          </a>
        </div>
      </div>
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
              href={`https://wa.me/918527928750`}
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
