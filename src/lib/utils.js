export const parseManualBatch = (batchInput) => {
  if (!batchInput.trim()) return [];
  
  const lines = batchInput.trim().split('\n');
  return lines.map((line, index) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) return null;

    const parts = trimmedLine.split(',');
    return {
      smiles: parts[0]?.trim() || '',
      name: parts[1]?.trim() || `Molecule_${index + 1}`
    };
  }).filter(mol => mol && mol.smiles);
};

export const parseCsvFile = (csvContent) => {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());

  // Auto-detect SMILES and name columns
  const smilesIdx = headers.findIndex(h =>
    h.toLowerCase().includes('smiles') ||
    h.toLowerCase().includes('smiles_string') ||
    h.toLowerCase() === 'smiles'
  );
  
  const nameIdx = headers.findIndex(h =>
    h.toLowerCase().includes('name') ||
    h.toLowerCase().includes('compound') ||
    h.toLowerCase().includes('molecule') ||
    h.toLowerCase().includes('id')
  );

  const molecules = [];
  for (let i = 1; i < lines.length && i < 101; i++) { // Limit preview to 100 rows
    const line = lines[i].trim();
    if (!line) continue;

    const cols = line.split(',');
    const smiles = smilesIdx >= 0 ? cols[smilesIdx]?.trim() : cols[0]?.trim();
    const name = nameIdx >= 0 ? cols[nameIdx]?.trim() : `Molecule_${i}`;

    if (smiles) {
      molecules.push({ smiles, name });
    }
  }

  return molecules;
};

export const validateFile = (file, acceptedTypes = ['.csv', '.sdf', '.mol']) => {
  if (!file) return { valid: false, error: 'No file selected' };
  
  const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
  const isValidType = acceptedTypes.includes(fileExtension);
  
  if (!isValidType) {
    return { 
      valid: false, 
      error: `Please upload a file with one of these extensions: ${acceptedTypes.join(', ')}` 
    };
  }
  
  return { valid: true };
};

export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};