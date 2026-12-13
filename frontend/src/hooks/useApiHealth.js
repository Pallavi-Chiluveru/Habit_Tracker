import { useCallback, useEffect, useState } from 'react';
import { checkApiHealth } from '../services/healthService.js';

const getHealthSnapshot = async () => {
  try {
    const result = await checkApiHealth();
    return { health: result?.data || null, error: null };
  } catch (err) {
    return {
      health: null,
      error: err.userMessage || err.message || 'Unable to reach backend API',
    };
  }
};

/**
 * Custom hook to verify connectivity with the backend health endpoint.
 */
export const useApiHealth = () => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const snapshot = await getHealthSnapshot();
    setHealth(snapshot.health);
    setError(snapshot.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    getHealthSnapshot().then((snapshot) => {
      if (!cancelled) {
        setHealth(snapshot.health);
        setError(snapshot.error);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { health, loading, error, refresh };
};
