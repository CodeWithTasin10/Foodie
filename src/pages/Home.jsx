import React from 'react';
import { Link } from 'react-router-dom';
import { items } from '../data/items';

function Home() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">MY PERSONAL COLLECTION</span>
        <h1>Good food.<br /><span>Great memories.</span></h1>
        <p>Welcome to my little collection of favourite foods. Explore different flavours, discover new dishes and find out what makes each one special.</p>
        <Link className="primary-button" to="/items">Explore the foods <span>→</span></Link>
        <div className="item-count"><strong>{items.length}</strong><span>foods in my collection</span></div>
      </div>
      <div className="hero-art" aria-label="Food illustration">
        <div className="hero-circle">
          <span className="hero-emoji">🍛</span>
          <span className="floating-emoji emoji-one">🍕</span>
          <span className="floating-emoji emoji-two">🍜</span>
          <span className="floating-emoji emoji-three">🍦</span>
        </div>
        <p className="art-caption">A collection made with love <span>♡</span></p>
      </div>
    </section>
  );
}

export default Home;