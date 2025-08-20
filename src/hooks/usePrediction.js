import { useState } from 'react';
import { apiService } from '../lib/api';

export const usePrediction = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const clearState = () => {
    setError(null);
    setResults(null);
  };

  const handleSinglePrediction = async (smiles, name) => {
    if (!smiles.trim()) {
      setError('SMILES string is required');
      return;
    }

    setLoading(true);
    clearState();

    try {
      const predictions = await apiService.singlePrediction(smiles, name);
      setResults(predictions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBatchPrediction = async (molecules) => {
    if (molecules.length === 0) {
      setError('No valid molecules found in batch input');
      return;
    }

    if (molecules.length > 100) {
      if (!confirm(`You are about to predict ${molecules.length} molecules. This may take a while. Continue?`)) {
        return;
      }
    }

    setLoading(true);
    clearState();

    try {
      const predictions = await apiService.batchPrediction(molecules);
      setResults(predictions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilePrediction = async (file, smilesColumn, nameColumn) => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    clearState();

    try {
      const predictions = await apiService.filePrediction(file, smilesColumn, nameColumn);
      setResults(predictions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const exportResults = async () => {
    if (!results || results.length === 0) {
      setError('No results to export');
      return;
    }

    try {
      await apiService.exportToCsv(results);
    } catch (err) {
      setError(err.message);
    }
  };

  const showStats = async () => {
    if (!results || results.length === 0) {
      setError('No results to analyze');
      return;
    }

    try {
      const stats = await apiService.getStats(results);
      alert(JSON.stringify(stats, null, 2));
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    loading,
    results,
    error,
    handleSinglePrediction,
    handleBatchPrediction,
    handleFilePrediction,
    exportResults,
    showStats,
    clearError: () => setError(null)
  };
};