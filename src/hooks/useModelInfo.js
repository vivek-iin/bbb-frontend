import { useState, useEffect } from 'react';
import { apiService } from '../lib/api';

export const useModelInfo = () => {
  const [modelInfo, setModelInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModelInfo = async () => {
      try {
        const info = await apiService.fetchModelInfo();
        setModelInfo(info);
      } catch (error) {
        console.error('Failed to fetch model info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchModelInfo();
  }, []);

  return { modelInfo, loading };
};