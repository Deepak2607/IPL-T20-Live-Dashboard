'use client'

import React from 'react';
import { Match } from '@/types/ipl';

interface LiveMatchCardProps {
  /** Match expected to be in `live` status with liveScore populated */
  match: Match;
}

/**
 * Displays a highlighted card for the currently live match.
 * Hidden when the provided match is not live or lacks liveScore data.
 */
export function LiveMatchCard({ match }: LiveMatchCardProps) {
  if (match.status !== 'live' || !match.liveScore) return null;

  return (
    <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg mb-6">
      {/* Header: Live badge and venue */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="font-bold text-lg">LIVE</span>
        </div>
        <div className="text-sm opacity-90">{match.venue}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scores: team1 and team2 */}
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{match.team1.logo}</span>
              <div>
                <div className="font-bold">{match.team1.shortName}</div>
                <div className="text-sm opacity-80">{match.team1.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{match.liveScore.team1Score}</div>
              <div className="text-sm opacity-80">{match.liveScore.overs} overs</div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{match.team2.logo}</span>
              <div>
                <div className="font-bold">{match.team2.shortName}</div>
                <div className="text-sm opacity-80">{match.team2.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{match.liveScore.team2Score}</div>
              <div className="text-sm opacity-80">Chasing</div>
            </div>
          </div>
        </div>

        {/* Live details: current batsmen, bowler, last over */}
        <div className="space-y-4">
          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-sm opacity-80 mb-2">Current Partnership</div>
            <div className="space-y-1">
              {match.liveScore.currentBatsman.map((batsman, idx) => (
                <div key={idx} className="font-semibold">
                  {batsman}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-sm opacity-80 mb-2">Current Bowler</div>
            <div className="font-semibold">{match.liveScore.currentBowler}</div>
          </div>

          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-sm opacity-80 mb-2">Last Over</div>
            <div className="flex space-x-2">
              {match.liveScore.lastOver.map((ball, idx) => (
                <span key={idx} className="bg-white/20 px-2 py-1 rounded text-sm font-bold">
                  {ball}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 