import React from "react";
import { Link } from "react-router-dom";
import "./css/4_footer.css";

const footerGroups = [
  [
    { label: "News", href: "https://pokemongo.com/en/news" },
    { label: "Seasons", href: "https://www.pokemongo.com/en/seasons" },
    { label: "Events", href: "https://pokemongo.com/events?hl=en" },
    { label: "Map", href: "https://pokemongo.com/en/map" },
    { label: "Community", href: "https://pokemongo.com/en/find-your-community" },
    { label: "Leaderboard", href: "https://pokemongo.com/en/leaderboard" },
  ],
  [
    { label: "Web Store", href: "https://store.pokemongo.com/?hl=en" },
    { label: "In-Person Tickets", href: "https://store.pokemongo.com/tickets" },
    { label: "Code Redemption", href: "https://store.pokemongo.com/offer-redemption?lang=en" },
    { label: "Reward Road", href: "https://pokemongo.com/en/reward-road" },
    { label: "Support", href: "https://niantic.helpshift.com/hc/en/6-pokemon-go/?p=web" },
  ],
];

const socials = [
  { label: "Facebook", text: "f", href: "https://www.facebook.com/PokemonGO" },
  { label: "Instagram", text: "ig", href: "https://www.instagram.com/pokemongoapp/" },
  { label: "YouTube", text: "yt", href: "https://www.youtube.com/pokemongo" },
  { label: "TikTok", text: "tt", href: "https://www.tiktok.com/@pokemongo" },
  { label: "X", text: "x", href: "https://x.com/PokemonGoApp" },
];

function Brand({ footer = false }) {
  return (
    <Link className={`brand${footer ? " footer-logo" : ""}`} to="/" aria-label="Pokemon GO home">
      <span className="brand-main">Pokemon</span>
      <span className="brand-sub">GO</span>
    </Link>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      {footerGroups.map((group, index) => (
        <div className="footer-links" key={index}>
          {group.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
      ))}

      <div className="footer-brand">
        <div className="social-row" aria-label="Social media links">
          {socials.map((social) => (
            <a href={social.href} aria-label={social.label} key={social.label}>
              {social.text}
            </a>
          ))}
        </div>
        <Brand footer />
        {/* Internal page links */}
        <div className="footer-internal-links">
          <Link to="/contact">Contact Us</Link>
          <Link to="/space-showroom">🌌 Galaxy Showroom</Link>
          <Link to="/">Home</Link>
        </div>
      </div>

      <div className="company">
        <h2>The Pokemon Company</h2>
        <p>Official Pokemon Partner</p>
      </div>
    </footer>
  );
}

export default Footer;
