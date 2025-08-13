'use client'

import React, { useState } from 'react';
import { Users, Target, TrendingUp, Trophy } from 'lucide-react';
import { useIplData } from '@/hooks/useIplData';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { LiveMatchCard } from '@/components/LiveMatchCard';
import { UpcomingMatchCard } from '@/components/UpcomingMatchCard';
import { PointsTable } from '@/components/PointsTable';
import { ScheduleView } from '@/components/ScheduleView';
import { StatsCard } from '@/components/StatsCard';
import { AppHeader } from '@/components/AppHeader';
import { NavTabs } from '@/components/NavTabs';

/**
 * DashboardPage: Top-level page that composes all dashboard sections
 * (header, nav tabs, overview with live + stats + upcoming, schedule, table).
 */
export default function DashboardPage() {
  const { matches, pointsTable, lastUpdated, loading, error } = useIplData();
  const isOnline = useOnlineStatus();
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'table'>('overview');

  // Derived data for the overview
  const liveMatch = matches.find((m) => m.status === 'live');
  const upcomingMatches = matches.filter((m) => m.status === 'upcoming').slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with connectivity + updated time */}
      <AppHeader isOnline={isOnline} lastUpdated={lastUpdated} />

      {/* Disclaimer: dummy data only, no scraping allowed */}
      {/* <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-xs sm:text-sm text-amber-800">
          <span className="font-semibold">Note:</span> 
          This demo uses dummy data. Web scraping of iplt20.com is not implemented due to legal and CORS restrictions.
        </div>
      </div> */}

      {/* Main navigation tabs */}
      <NavTabs activeTab={activeTab} onChange={setActiveTab} />

      {/* Main content area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <div className="text-center text-sm text-gray-500">Loading data...</div>}
        {error && <div className="text-center text-sm text-red-600 mb-4">{error}</div>}

        {/* Overview tab */}
        {!loading && activeTab === 'overview' && (
          <div className="space-y-8">
            {liveMatch && <LiveMatchCard match={liveMatch} />}

            {/* High-level stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard icon={<Users className="w-6 h-6 text-white" />} title="Total Teams" value="8" subtitle="Competing this season" color="bg-blue-500" />
              <StatsCard icon={<Target className="w-6 h-6 text-white" />} title="Matches Played" value="45" subtitle="Out of 74 total" color="bg-green-500" />
              <StatsCard icon={<TrendingUp className="w-6 h-6 text-white" />} title="Highest Score" value="263/5" subtitle="RCB vs PBKS" color="bg-purple-500" />
              <StatsCard icon={<Trophy className="w-6 h-6 text-white" />} title="Table Leader" value={pointsTable[0]?.team?.shortName || '-'} subtitle={`${pointsTable[0]?.points ?? '-'} points`} color="bg-yellow-500" />
            </div>

            {/* Upcoming matches preview */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Matches</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingMatches.map((match) => (
                  <UpcomingMatchCard key={match.id} match={match} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Schedule tab */}
        {!loading && activeTab === 'schedule' && <ScheduleView matches={matches} />}
        {/* Points table tab */}
        {!loading && activeTab === 'table' && <PointsTable data={pointsTable} />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>IPL T20 Dashboard • Built with Next.js, React & TypeScript</p>
            <p className="mt-1">Data updates every 30 seconds during live matches</p>
          </div>
        </div>
      </footer>
    </div>
  );
} 