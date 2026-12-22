import { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm.jsx';
import ErrorState from './components/ErrorState.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import ItemList from './components/ItemList.jsx';
import LoadingState from './components/LoadingState.jsx';
import './App.css';

async function fetchItems() {
  const response = await fetch('/api/items');
  if (!response.ok) {
    throw new Error('Failed to load items. Something went wrong.');
  }
  return response.json();
}

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchItems();
        if (!cancelled) {
          setItems(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong. Failed to load items.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAdd(name) {
    setSubmitting(true);
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error('Failed to add item.');
      }

      const created = await response.json();

      try {
        const refreshed = await fetchItems();
        const alreadyListed = refreshed.some(
          (item) => item.id === created.id || item.name === created.name
        );
        setItems(alreadyListed ? refreshed : [...refreshed, created]);
      } catch {
        setItems((current) => [...current, created]);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const selectedItem = items.find((item) => item.id === selectedId) || null;

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">ITCS333 · Assignment 7</p>
        <h1>Items</h1>
        <p className="lede">Browse the catalog, open an item, and add new stock.</p>
      </header>

      {loading ? <LoadingState /> : null}
      {!loading && error ? <ErrorState message={error} /> : null}

      {!loading && !error ? (
        <>
          <div className="layout">
            <section className="panel" aria-labelledby="catalog-heading">
              <h2 id="catalog-heading">Catalog</h2>
              <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
            </section>
            <ItemDetail item={selectedItem} />
          </div>
          <AddItemForm onAdd={handleAdd} submitting={submitting} />
        </>
      ) : null}
    </div>
  );
}
