import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { items } from '../data/items';

function ItemDetails() {
  const { id } = useParams();
  const item = items.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <section className="not-found">
        <span className="eyebrow">FOOD NOT FOUND</span>
        <h1>That item isn't in my collection.</h1>
        <p>Please go back and choose a food from the list.</p>
        <Link className="primary-button" to="/items">Back to foods</Link>
      </section>
    );
  }

  return (
    <section className="details-wrap">
      <Link className="back-link" to="/items">← Back to foods</Link>
      <div className="details-card">
        <div className="details-illustration">🍽️</div>
        <div className="details-info">
          <span className="category-tag">{item.category}</span>
          <h1>{item.name}</h1>
          <p className="details-description">{item.description}</p>
          <div className="detail-row"><span>Category</span><strong>{item.category}</strong></div>
          <div className="detail-row"><span>Origin</span><strong>{item.origin}</strong></div>
          <div className="detail-row"><span>Taste</span><strong>{item.taste}</strong></div>
          <Link className="primary-button" to="/items">Back to the list</Link>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;