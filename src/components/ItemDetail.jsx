export default function ItemDetail({ item }) {
  if (!item) {
    return (
      <aside className="detail detail-empty">
        <h2>Details</h2>
        <p>Select an item from the list to inspect it.</p>
      </aside>
    );
  }

  const amount = typeof item.price === 'number' ? String(item.price) : 'unavailable';

  return (
    <aside className="detail">
      <h2>Details</h2>
      <p className="detail-name">{item.name}</p>
      <p className="detail-price">{amount}</p>
      <p className="detail-id">#{item.id}</p>
    </aside>
  );
}
