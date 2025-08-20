export default function ErrorDisplay({ error, onClear }) {
  if (!error) return null;

  return (
    <div className="error-display">
      <div className="error-content">
        <h3>Error:</h3>
        <p>{error}</p>
        {onClear && (
          <button onClick={onClear} className="error-clear-btn">
            Clear
          </button>
        )}
      </div>
    </div>
  );
}