export default function ItemList({ items, selectedId, onSelect }) {
  if (items.length === 0) {
    return <p className="empty">No items yet. Add one below.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => {
        const selected = item.id === selectedId;
        return (
          <li key={item.id}>
            <button
              type="button"
              className={selected ? 'item-button selected' : 'item-button'}
              onClick={() => onSelect(item.id)}
              aria-pressed={selected}
            >
              <span className="item-name">{item.name}</span>
              <span className="item-hint">View details</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
