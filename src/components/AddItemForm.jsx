import { useState } from 'react';

export default function AddItemForm({ onAdd, submitting }) {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setValidationError('Name is required.');
      return;
    }

    setValidationError('');
    try {
      await onAdd(trimmed);
      setName('');
    } catch (error) {
      setValidationError(error.message || 'Failed to add item.');
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2>Add item</h2>
      <label htmlFor="item-name">Name</label>
      <div className="add-form-row">
        <input
          id="item-name"
          name="name"
          type="text"
          placeholder="Item name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="off"
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : 'Add item'}
        </button>
      </div>
      {validationError ? (
        <p className="form-error" role="alert">
          {validationError}
        </p>
      ) : null}
    </form>
  );
}
