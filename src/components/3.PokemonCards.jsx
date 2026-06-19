import React from "react";
import "./css/3_pokemon_cards.css";

const pokemon = [
  {
    name: "Pikachu",
    type: "Electric",
    className: "electric",
    image: "/assets/pikachu.png",
    details:
      "Pikachu stores electricity in its cheeks. Region: Kanto. Power: Thunderbolt. Buddy skill: Quick Charge.",
  },
  {
    name: "Charmander",
    type: "Fire",
    className: "fire",
    image: "/assets/charmander.png",
    details:
      "Charmander's tail flame burns brighter when its courage rises. Region: Kanto. Power: Flamethrower.",
  },
  {
    name: "Squirtle",
    type: "Water",
    className: "water",
    image: "/assets/squirtle.png",
    details:
      "Squirtle uses its shell for protection and launches water attacks. Region: Kanto. Power: Aqua Tail.",
  },
  {
    name: "Bulbasaur",
    type: "Grass",
    className: "grass",
    image: "/assets/bulbasaur.png",
    details:
      "Bulbasaur carries a growing plant bulb on its back. Region: Kanto. Power: Vine Whip.",
  },
  {
    name: "Jigglypuff",
    type: "Fairy",
    className: "fairy",
    image: "/assets/jigglypuff.png",
    details:
      "Jigglypuff charms crowds with a soothing melody. Region: Kanto. Power: Sing.",
  },
  {
    name: "Meowth",
    type: "Normal",
    className: "normal",
    image: "/assets/meowth.png",
    details:
      "Meowth is clever, quick, and alert for shiny rewards. Region: Kanto. Power: Pay Day.",
  },
  {
    name: "Psyduck",
    type: "Water",
    className: "water",
    image: "/assets/psyduck.png",
    details:
      "Psyduck hides surprising psychic power. Region: Kanto. Power: Confusion.",
  },
  {
    name: "Eevee",
    type: "Normal",
    className: "normal",
    image: "/assets/eevee.png",
    details:
      "Eevee has a flexible spirit and can grow in many directions. Region: Kanto. Power: Swift.",
  },
  {
    name: "Snorlax",
    type: "Normal",
    className: "normal",
    image: "/assets/snorlax.png",
    details:
      "Snorlax is peaceful until battle calls. Region: Kanto. Power: Body Slam.",
  },
];

function SectionTitle({ as = "h2", children, compact = false }) {
  const Heading = as;
  return (
    <div className={`section-title${compact ? " compact" : ""}`}>
      <span />
      <Heading>{children}</Heading>
      <span />
    </div>
  );
}

function PokemonCard({ item }) {
  return (
    <details className={`pokemon-card ${item.className}`}>
      <summary>
        <img src={item.image} alt={item.name} />
        <span className="pokemon-copy">
          <strong>{item.name}</strong>
          <span className="type-pill">{item.type}</span>
          <span className="card-button">View Details</span>
        </span>
      </summary>
      <p>{item.details}</p>
    </details>
  );
}

function PokemonCards() {
  return (
    <section className="featured-section">
      <SectionTitle compact>Featured Pokemon</SectionTitle>
      <div className="pokemon-grid">
        {pokemon.map((item) => (
          <PokemonCard item={item} key={item.name} />
        ))}
      </div>
    </section>
  );
}

export default PokemonCards;
