import { API_BASE_URL } from './constants';

class ApiService {
  async fetchModelInfo() {
    try {
      const response = await fetch(`${API_BASE_URL}/model/info`);
      const data = await response.json();
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Failed to fetch model info:', error);
      return null;
    }
  }

  async singlePrediction(smiles, name = 'Unknown') {
    const response = await fetch(`${API_BASE_URL}/predict/single`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ smiles, name }),
    });

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Prediction failed');
    }
    
    return [data.data];
  }

  async batchPrediction(molecules) {
    const response = await fetch(`${API_BASE_URL}/predict/batch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ molecules }),
    });

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Batch prediction failed');
    }
    
    return data.data.predictions;
  }

  async filePrediction(file, smilesColumn = '', nameColumn = '') {
    const formData = new FormData();
    formData.append('molecularfile', file);
    
    if (smilesColumn) formData.append('smiles_column', smilesColumn);
    if (nameColumn) formData.append('name_column', nameColumn);

    const response = await fetch(`${API_BASE_URL}/predict/file`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'File prediction failed');
    }
    
    return data.data.predictions;
  }

  async exportToCsv(predictions) {
    const response = await fetch(`${API_BASE_URL}/export/csv`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        predictions,
        filename: `bbb_predictions_${Date.now()}.csv`
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Export failed');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bbb_predictions_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  async getStats(predictions) {
    const response = await fetch(`${API_BASE_URL}/stats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ predictions }),
    });

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Stats calculation failed');
    }
    
    return data.data;
  }
}

export const apiService = new ApiService();