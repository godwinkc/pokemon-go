import React from "react";
import "./css/2_video.css";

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

function VideoSection() {
  return (
    <>
      <section className="hero-video">
        <video
          autoPlay
          muted
          loop
          playsInline
          controls
          poster="/assets/pokemon-reference.png"
        >
          <source
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </section>

      <section className="intro-section">
        <SectionTitle as="h1">Catch Your Adventure</SectionTitle>
        <p>
          Step into a world of wonder, friendship, and thrilling battles. Explore new regions,
          meet incredible Pokemon, and become the ultimate Pokemon Trainer!
        </p>
        <a className="primary-button" href="https://pokemongo.com/en/gofest">
          Begin Your Journey
        </a>
      </section>
    </>
  );
}

export default VideoSection;
