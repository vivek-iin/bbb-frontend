import { useState } from 'react';
import JSMEEditor from './JSMEEditor';

export default function SinglePrediction({ onPredict, loading }) {
  const [smiles, setSmiles] = useState('');
  const [name, setName] = useState('');
  const [useEditor, setUseEditor] = useState(false);

  const handleSubmit = () => {
    onPredict(smiles, name || 'Unknown');
  };

  const toggleEditor = () => {
    setUseEditor(!useEditor);
    if (useEditor) {
      setSmiles(''); 
    }
  };

  return (
    <div className="single-prediction">
      <h2>Single Molecule Prediction</h2>

      <JSMEEditor
        useEditor={useEditor}
        onToggleEditor={toggleEditor}
        smiles={smiles}
        onSmilesChange={setSmiles}
      />

      <div className="form-group">
        <label>Name (optional):</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Molecule name"
          className="name-input"
        />
      </div>

      <button 
        onClick={handleSubmit} 
        disabled={loading || !smiles.trim()}
        className="predict-btn"
      >
        {loading ? 'Predicting...' : 'Predict'}
      </button>
    </div>
  );
}