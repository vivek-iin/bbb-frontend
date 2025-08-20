export default function ResultsTable({ results, onExport, onShowStats }) {
  if (!results || results.length === 0) {
    return null;
  }

  return (
    <div className="results-section">
      <div className="results-header">
        <h2>Results</h2>
        <div className="results-actions">
          <button onClick={onExport} className="export-btn">
            Export to CSV
          </button>
          <button onClick={onShowStats} className="stats-btn">
            Show Statistics
          </button>
        </div>
      </div>

      <div className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>SMILES</th>
              <th>Prediction</th>
              <th>BBB- Probability</th>
              <th>BBB+ Probability</th>
              <th>Confidence</th>
              <th>Interpretation</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td>{result.name || 'Unknown'}</td>
                <td className="smiles-cell">{result.smiles || 'N/A'}</td>
                <td className={`prediction-cell ${result.prediction?.toLowerCase()}`}>
                  {result.prediction || 'N/A'}
                </td>
                <td>{result.probability_bbb_negative || 'N/A'}</td>
                <td>{result.probability_bbb_positive || 'N/A'}</td>
                <td>{result.confidence || 'N/A'}</td>
                <td>{result.interpretation || 'N/A'}</td>
                <td className={`status-cell ${result.status?.toLowerCase()}`}>
                  {result.status || 'Unknown'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}