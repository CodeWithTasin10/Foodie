import React from 'react';
import { Link } from 'react-router-dom';

function ItemCard({ item }) {
  return (
    <article className="food-card">
      <div className="food-card-icon" aria-hidden="true">🍴</div>
      <div className="food-card-content">
        <span className="category-tag">{item.category}</span>
        <h2>{item.name}</h2>
        <p>{item.taste}</p>
        <Link className="text-link" to={`/items/${item.id}`}>View details <span>→</span></Link>
      </div>
    </article>
  );
}

export default ItemCard;