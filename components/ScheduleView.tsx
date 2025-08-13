'use client'

import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Match } from '@/types/ipl';

/**
 * Lists upcoming/scheduled matches in a simple, scrollable list.
 */
export function ScheduleView({ matches }: { matches: Match[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Match Schedule</h2>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {/* Skip the first match if it's the live card presented elsewhere */}
        {matches.slice(1).map((match) => (
          <div key={match.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{match.team1.logo}</span>
                  <span className="font-semibold text-gray-900">{match.team1.shortName}</span>
                </div>
                <span className="text-gray-400 text-sm">vs</span>
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{match.team2.logo}</span>
                  <span className="font-semibold text-gray-900">{match.team2.shortName}</span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end space-y-1">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(match.date).toLocaleDateString()}</span>
                  <Clock className="w-4 h-4 ml-2" />
                  <span>{match.time}</span>
                </div>
                <div className="text-xs text-gray-500">{match.venue}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 