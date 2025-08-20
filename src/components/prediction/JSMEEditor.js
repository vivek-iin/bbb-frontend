import { useJSME } from '../../hooks/useJSME';

export default function JSMEEditor({ useEditor, onToggleEditor, smiles, onSmilesChange }) {
  const { jsmeRef, error, clearStructure, loadSampleMolecule } = useJSME(useEditor, onSmilesChange);

  return (
    <div className="jsme-editor-section">
      <div className="editor-toggle">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={useEditor}
            onChange={onToggleEditor}
          />
          Use Chemical Structure Editor
        </label>
      </div>

      {useEditor ? (
        <div className="editor-container">
          <h3>Chemical Structure Editor</h3>
          <div 
            id="jsme-container" 
            ref={jsmeRef} 
            className="jsme-container"
          />
          <div className="editor-controls">
            <button onClick={clearStructure} className="editor-btn">
              Clear Structure
            </button>
            <button onClick={loadSampleMolecule} className="editor-btn">
              Load Sample (Caffeine)
            </button>
          </div>
          <div className="smiles-display">
            <label>Generated SMILES:</label>
            <input
              type="text"
              value={smiles}
              onChange={(e) => onSmilesChange(e.target.value)}
              placeholder="SMILES will appear here"
              className="smiles-input"
            />
          </div>
          {error && <div className="editor-error">{error}</div>}
        </div>
      ) : (
        <div className="manual-input">
          <label>SMILES:</label>
          <input
            type="text"
            value={smiles}
            onChange={(e) => onSmilesChange(e.target.value)}
            placeholder="Enter SMILES string"
            className="smiles-input"
          />
        </div>
      )}
    </div>
  );
}