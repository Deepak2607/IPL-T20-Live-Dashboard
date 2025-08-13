'use client'

import { useEffect, useState } from 'react';
import { Match, PointsTableEntry } from '@/types/ipl';

/**
 * Fetches IPL dashboard data from the local API (`/api/scrape`).
 * - Returns matches and points table (dummy data by design)
 * - Exposes loading/error and lastUpdated timestamp
 * - Polls every 30s to simulate live updates
 */
export function useIplData() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [pointsTable, setPointsTable] = useState<PointsTableEntry[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchData() {
    try {
      setError(null);
      // no-store to avoid caching when polling
      const res = await fetch('/api/scrape', { cache: 'no-store' });
      const data = await res.json();
      setMatches(data.matches);
      setPointsTable(data.pointsTable);
      setLastUpdated(new Date(data.generatedAt || Date.now()));
      setLoading(false);
    } catch {
      setError('Failed to load data. Retrying...');
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    // Poll every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return { matches, pointsTable, lastUpdated, loading, error };
} 