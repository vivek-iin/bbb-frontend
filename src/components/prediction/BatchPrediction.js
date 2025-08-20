import { useState } from 'react';
import { BATCH_FORMATS, SAMPLE_MOLECULES } from '../../lib/constants';
import { parseManualBatch, parseCsvFile } from '../../lib/utils';

export default function BatchPrediction({ onPredict, loading }) {
  const [format, setFormat] = useState(BATCH_FORMATS.MANUAL);
  const [batchInput, setBatchInput] = useState('');
  const [batchFile, setBatchFile] = useState(null);
  const [batchPreview, setBatchPreview] = useState([]);
  const [showPreview, setShowPreview] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setBatchFile(file);

    if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const molecules = parseCsvFile(e.target.result);
          setBatchPreview(molecules);
          setShowPreview(true);
        } catch (error) {
          console.error('Failed to parse CSV file:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = () => {
    let molecules = [];

    if (format === BATCH_FORMATS.MANUAL) {
      molecules = parseManualBatch(batchInput);
    } else {
      molecules = batchPreview;
    }

    onPredict(molecules);
  };

  const addSampleBatch = () => {
    setBatchInput(SAMPLE_MOLECULES.join('\n'));
    setFormat(BATCH_FORMATS.MANUAL);
  };

  const clearBatch = () => {
    setBatchInput('');
    setBatchFile(null);
    setBatchPreview([]);
    setShowPreview(false);
  };

  const getMoleculeCount = () => {
    if (format === BATCH_FORMATS.MANUAL) {
      return parseManualBatch(batchInput).length;
    }
    return batchPreview.length;
  };

  const canSubmit = () => {
    if (format === BATCH_FORMATS.MANUAL) {
      return batchInput.trim() && !loading;
    }
    return batchPreview.length > 0 && !loading;
  };

  return (
    <div className="batch-prediction">
      <h2>Batch Prediction</h2>

      <div className="input-method-selector">
        <h3>Input Method</h3>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              value={BATCH_FORMATS.MANUAL}
              checked={format === BATCH_FORMATS.MANUAL}
              onChange={(e) => setFormat(e.target.value)}
            />
            Manual Text Input
          </label>
          <label className="radio-label">
            <input
              type="radio"
              value={BATCH_FORMATS.CSV}
              checked={format === BATCH_FORMATS.CSV}
              onChange={(e) => setFormat(e.target.value)}
            />
            CSV File Upload
          </label>
        </div>
      </div>

      {format === BATCH_FORMATS.MANUAL ? (
        <div className="manual-batch-input">
          <div className="form-group">
            <label>Batch Input:</label>
            <p className="format-hint">
              Format: SMILES,Name (one per line) or just SMILES (one per line)
            </p>
            <textarea
              value={batchInput}
              onChange={(e) => setBatchInput(e.target.value)}
              placeholder="CCO,Ethanol&#10;c1ccccc1,Benzene&#10;CN1C=NC2=C1C(=O)N(C(=O)N2C)C,Caffeine"
              rows="10"
              className="batch-textarea"
            />
          </div>
          <div className="batch-controls">
            <button onClick={addSampleBatch} className="sample-btn">
              Load Sample Molecules
            </button>
            <button onClick={clearBatch} className="clear-btn">
              Clear
            </button>
          </div>
          <div className="molecule-count">
            <p>Molecules to predict: {getMoleculeCount()}</p>
          </div>
        </div>
      ) : (
        <div className="csv-batch-input">
          <div className="form-group">
            <label>Upload CSV File:</label>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="file-input"
            />
          </div>
          {batchFile && (
            <div className="file-info">
              <p>File: {batchFile.name}</p>
            </div>
          )}
          <div className="batch-controls">
            <button onClick={clearBatch} className="clear-btn">
              Clear File
            </button>
          </div>
        </div>
      )}

      {showPreview && batchPreview.length > 0 && (
        <div className="batch-preview">
          <h3>Preview (showing first {Math.min(batchPreview.length, 10)} molecules):</h3>
          <div className="preview-table-container">
            <table className="preview-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SMILES</th>
                </tr>
              </thead>
              <tbody>
                {batchPreview.slice(0, 10).map((mol, index) => (
                  <tr key={index}>
                    <td>{mol.name}</td>
                    <td>{mol.smiles}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Total molecules detected: {batchPreview.length}</p>
          {batchPreview.length > 10 && (
            <p>... and {batchPreview.length - 10} more</p>
          )}
        </div>
      )}

      <div className="submit-section">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit()}
          className="predict-btn"
        >
          {loading ? 'Predicting...' : `Predict ${getMoleculeCount()} Molecules`}
        </button>
      </div>

      <div className="batch-tips">
        <h4>Batch Prediction Tips:</h4>
        <ul>
          <li><strong>Manual Input:</strong> Enter one molecule per line. Use format "SMILES,Name" or just "SMILES"</li>
          <li><strong>CSV Upload:</strong> Upload a CSV file with SMILES column (automatically detected)</li>
          <li><strong>Large Batches:</strong> For more than 100 molecules, you'll get a confirmation prompt</li>
          <li><strong>Supported Formats:</strong> Standard SMILES notation</li>
          <li><strong>Examples:</strong> CCO (ethanol), c1ccccc1 (benzene), CN1C=NC2=C1C(=O)N(C(=O)N2C)C (caffeine)</li>
        </ul>
      </div>
    </div>
  );
}