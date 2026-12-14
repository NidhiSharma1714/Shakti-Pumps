'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Ext } from './ui';
import { PRODUCTS } from '@/lib/products';
import { SITE } from '@/lib/site';

const CATEGORIES = [['all', 'All'], ['pumps', 'Pumps'], ['motors', 'Motors'], ['controllers', 'Controllers'], ['others', 'Others']];
const ALL = Object.entries(PRODUCTS).flatMap(([category, items]) =>
  items.map(([name, slug, text]) => ({ category, name, slug, text })));

// Supports deep links such as /products?category=motors
export function CatalogueFromUrl() {
  const wanted = useSearchParams().get('category');
  const initial = CATEGORIES.some(([id]) => id === wanted) ? wanted : 'all';
  return <ProductCatalogue key={initial} initial={initial} />;
}

export default function ProductCatalogue({ initial = 'all' }) {
  const [category, setCategory] = useState(initial);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = ALL.filter(p => (category === 'all' || p.category === category)
    && `${p.category} ${p.name} ${p.text}`.toLowerCase().includes(q));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter products">
        {CATEGORIES.map(([id, label]) => (
          <button key={id} type="button" className="chip" aria-pressed={category === id}
            onClick={() => setCategory(id)}>{label}</button>
        ))}
        <div className="search">
          <label className="sr-only" htmlFor="product-search">Search products</label>
          <input id="product-search" type="search" placeholder="Search products…" value={query}
            onChange={e => setQuery(e.target.value)} />
        </div>
      </div>
      <p role="status">
        {shown.length ? `${shown.length} product${shown.length === 1 ? '' : 's'} shown` : 'No products match your search.'}
      </p>
      <div className="grid">
        {shown.map(p => (
          <article key={p.slug} className="card">
            <span className="tag">{p.category}</span><h3>{p.name}</h3><p>{p.text}</p>
            <Ext className="more" href={`${SITE}/${p.slug}/`}>Product details →<span className="sr-only"> for {p.name}</span></Ext>
          </article>
        ))}
      </div>
    </>
  );
}
