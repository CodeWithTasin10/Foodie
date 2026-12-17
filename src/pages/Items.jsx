import React from 'react';
import { useState } from 'react';
import { items } from '../data/items';
import ItemCard from '../components/ItemCard';

function Items() {
  const [searchText, setSearchText] = useState('');

  const filteredItems = items.filter((item) => {
    const search = searchText.toLowerCase();
    return (
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.origin.toLowerCase().includes(search)
    );
  });

  return (
    <section>
      <div className="page-heading">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>Favourite <span>Foods</span></h1>
        <p>Every dish has its own flavour and story. Which one will you explore?</p>
      </div>

      <label className="search-label" htmlFor="food-search">Search foods</label>
      <input
        id="food-search"
        className="search-input"
        type="search"
        placeholder="Try biryani, dessert, Italian..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <p className="count-line">Showing {filteredItems.length} of {items.length} foods</p>

      {filteredItems.length > 0 ? (
        <div className="food-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🔎</span>
          <h2>Nothing found</h2>
          <p>Try another food name or category.</p>
        </div>
      )}
    </section>
  );
}

export default Items;