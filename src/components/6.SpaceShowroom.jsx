import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./1.Navbar";
import "./css/6_space_showroom.css";

function GalaxyItem(props) {
  return (
    <div className="galaxy-item">
      <div className="galaxy-icon">{props.icon}</div>
      <h4 className="galaxy-name">{props.celestialBody}</h4>
      <p className="galaxy-stat">{props.category}</p>
    </div>
  );
}

function SpaceShowroom() {
  return (
    <main className="space-page">
      <section className="space-hero">
        <h1>🌌 Galaxy Showroom</h1>
        <p>Explore the wonders of our solar system and beyond</p>
      </section>

      <section className="space-grid-section">
        <div className="space-grid">
          <GalaxyItem icon="☀️" celestialBody="The Sun" category="Star · G-type Main Sequence" />
          <GalaxyItem icon="🌍" celestialBody="Earth" category="Planet · Terrestrial" />
          <GalaxyItem icon="🔴" celestialBody="Mars" category="Planet · Rocky Desert World" />
          <GalaxyItem icon="🪐" celestialBody="Saturn" category="Planet · Gas Giant with Rings" />
          <GalaxyItem icon="🌕" celestialBody="The Moon" category="Natural Satellite · Lunar" />
          <GalaxyItem icon="☄️" celestialBody="Halley's Comet" category="Comet · Periodic Visitor" />
        </div>
      </section>

      <div className="space-home-link">
        <Link to="/" className="primary-button">← Back to Home</Link>
      </div>
    </main>
  );
}

export default SpaceShowroom;
