'use client'

import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Match } from '@/types/ipl';

/**
 * Card displaying a single upcoming match with date, time and venue.
 */
export function UpcomingMatchCard({ match }: { match: Match }) {
  if (match.status !== 'upcoming') return null;
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{new Date(match.date).toLocaleDateString()}</span>
          <Clock className="w-4 h-4 ml-2" />
          <span>{match.time}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-xl">{match.team1.logo}</span>
          <span className="font-semibold">{match.team1.shortName}</span>
        </div>
        <span className="text-gray-400 font-bold">VS</span>
        <div className="flex items-center space-x-3">
          <span className="font-semibold">{match.team2.shortName}</span>
          <span className="text-xl">{match.team2.logo}</span>
        </div>
      </div>

      <div className="text-xs text-gray-500 text-center">{match.venue}</div>
    </div>
  );
} 