export default function ErrorState({ message }) {
  return (
    <p className="status status-error" role="alert">
      {message || 'Something went wrong. Failed to load items.'}
    </p>
  );
}
