import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./css/1_navbar.css";

const navLinks = [
  { label: "Home", to: "/", internal: true },
  { label: "Go Fest", href: "https://pokemongo.com/en/gofest" },
  { label: "News", href: "https://pokemongo.com/en/news" },
  { label: "Seasons", href: "https://www.pokemongo.com/en/seasons" },
  { label: "Events", href: "https://pokemongo.com/events?hl=en" },
  { label: "Map", href: "https://pokemongo.com/en/map" },
  { label: "Community", href: "https://pokemongo.com/en/find-your-community" },
  { label: "Leaderboard", href: "https://pokemongo.com/en/leaderboard" },
  { label: "Shop", href: "https://store.pokemongo.com/?hl=en" },
  { label: "Contact", to: "/contact", internal: true },
];

export function Brand({ footer = false }) {
  return (
    <Link className={`brand${footer ? " footer-logo" : ""}`} to="/" aria-label="Pokemon GO home">
      <span className="brand-main">Pokemon</span>
      <span className="brand-sub">GO</span>
    </Link>
  );
}

function Navbar() {
  return (
    <header className="site-header">
      <Brand />
      <nav className="main-nav" aria-label="Pokemon GO navigation">
        {navLinks.map((link) =>
          link.internal ? (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ) : (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          )
        )}
      </nav>
      <a className="sign-in" href="https://signin.nianticlabs.com/">
        Sign In
      </a>
    </header>
  );
}

export default Navbar;
