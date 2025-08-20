import { useState } from 'react';
import { validateFile } from '../../lib/utils';

export default function FileUpload({ onPredict, loading }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [smilesColumn, setSmilesColumn] = useState('');
  const [nameColumn, setNameColumn] = useState('');
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setError(null);
    
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const validation = validateFile(file, ['.csv', '.sdf', '.mol']);
    if (!validation.valid) {
      setError(validation.error);
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = () => {
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    onPredict(selectedFile, smilesColumn, nameColumn);
  };

  return (
    <div className="file-upload">
      <h2>File Upload Prediction</h2>

      <div className="form-group">
        <label>Select File (CSV, SDF, MOL):</label>
        <input
          type="file"
          onChange={handleFileChange}
          accept=".csv,.sdf,.mol"
          className="file-input"
        />
        {selectedFile && (
          <div className="file-info">
            <p>Selected: {selectedFile.name}</p>
            <p>Size: {(selectedFile.size / 1024).toFixed(2)} KB</p>
          </div>
        )}
      </div>

      {selectedFile && selectedFile.name.endsWith('.csv') && (
        <>
          <div className="form-group">
            <label>SMILES Column (for CSV):</label>
            <input
              type="text"
              value={smilesColumn}
              onChange={(e) => setSmilesColumn(e.target.value)}
              placeholder="Column name for SMILES (optional - auto-detected)"
              className="column-input"
            />
          </div>

          <div className="form-group">
            <label>Name Column (for CSV):</label>
            <input
              type="text"
              value={nameColumn}
              onChange={(e) => setNameColumn(e.target.value)}
              placeholder="Column name for molecule names (optional)"
              className="column-input"
            />
          </div>
        </>
      )}

      {error && (
        <div className="file-error">
          {error}
        </div>
      )}

      <div className="submit-section">
        <button 
          onClick={handleSubmit} 
          disabled={loading || !selectedFile}
          className="predict-btn"
        >
          {loading ? 'Processing...' : 'Upload and Predict'}
        </button>
      </div>

      <div className="file-upload-tips">
        <h4>File Upload Tips:</h4>
        <ul>
          <li><strong>CSV Files:</strong> Should contain SMILES strings in a column. Column names are auto-detected.</li>
          <li><strong>SDF Files:</strong> Standard Structure Data Format files are supported.</li>
          <li><strong>MOL Files:</strong> Single molecule MOL files can be uploaded.</li>
          <li><strong>File Size:</strong> Please keep files under 10MB for optimal performance.</li>
          <li><strong>Column Detection:</strong> For CSV files, SMILES and name columns are automatically detected, but you can specify them manually.</li>
        </ul>
      </div>
    </div>
  );
}