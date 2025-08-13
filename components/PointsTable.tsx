'use client'

import React from 'react';
import { Trophy } from 'lucide-react';
import { PointsTableEntry } from '@/types/ipl';

/**
 * Renders the tournament points table.
 * Columns: Pos (rank), Team, M (matches), W (wins), L (losses), Pts (points), NRR (net run rate)
 */
export function PointsTable({ data }: { data: PointsTableEntry[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-600" />
          <h2 className="text-lg font-bold text-gray-900">Points Table</h2>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pos</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">M</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">W</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">L</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Pts</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">NRR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((entry, idx) => (
              <tr key={entry.team.shortName} className={`hover:bg-gray-50 ${idx < 4 ? 'bg-green-50' : ''}`}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{entry.position}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{entry.team.logo}</span>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{entry.team.shortName}</div>
                      <div className="text-xs text-gray-500 hidden sm:block">{entry.team.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">{entry.matches}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 text-center font-semibold">{entry.wins}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 text-center font-semibold">{entry.losses}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center font-bold">{entry.points}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm text-center font-semibold ${entry.nrr >= 0 ? 'text-green-600' : 'text-red-600'}`}>{entry.nrr > 0 ? '+' : ''}{entry.nrr.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <div className="flex items-center space-x-4 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-100 border border-green-200 rounded" />
            <span>Playoff Qualification</span>
          </div>
          <div>M: Matches, W: Wins, L: Losses, Pts: Points, NRR: Net Run Rate</div>
        </div>
      </div>
    </div>
  );
} 