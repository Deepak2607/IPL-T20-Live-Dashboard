// Web scraping of iplt20.com is not implemented due to legal and CORS restrictions. 
// It would violate their terms of service, so only dummy data is used in thi demo API.

import { NextResponse } from 'next/server';
import { Match, PointsTableEntry, Team } from '@/types/ipl';

// Static team catalog used to assemble dummy matches and points table
const teams: Team[] = [
  { name: 'Chennai Super Kings', shortName: 'CSK', logo: '🦁', primaryColor: 'bg-yellow-500' },
  { name: 'Mumbai Indians', shortName: 'MI', logo: '🔵', primaryColor: 'bg-blue-600' },
  { name: 'Royal Challengers Bangalore', shortName: 'RCB', logo: '🔴', primaryColor: 'bg-red-600' },
  { name: 'Kolkata Knight Riders', shortName: 'KKR', logo: '🟣', primaryColor: 'bg-purple-600' },
  { name: 'Delhi Capitals', shortName: 'DC', logo: '🔵', primaryColor: 'bg-blue-500' },
  { name: 'Punjab Kings', shortName: 'PBKS', logo: '🔴', primaryColor: 'bg-red-500' },
  { name: 'Rajasthan Royals', shortName: 'RR', logo: '🟣', primaryColor: 'bg-pink-500' },
  { name: 'Sunrisers Hyderabad', shortName: 'SRH', logo: '🟠', primaryColor: 'bg-orange-500' },
];

/**
 * Generates a live match followed by a few upcoming matches using the static team catalog.
 * All values are deterministic placeholders for demo purposes.
 */
function generateMatches(): Match[] {
  const matches: Match[] = [];
  const venues = [
    'Wankhede Stadium, Mumbai',
    'Eden Gardens, Kolkata',
    'M. Chinnaswamy Stadium, Bangalore',
    'Chepauk Stadium, Chennai',
  ];

  // Live match (dummy)
  matches.push({
    id: '1',
    team1: teams[0],
    team2: teams[1],
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    venue: venues[0],
    status: 'live',
    liveScore: {
      team1Score: '156/4',
      team2Score: '89/2',
      overs: '12.3',
      currentBatsman: ['MS Dhoni*', 'Ravindra Jadeja'],
      currentBowler: 'Jasprit Bumrah',
      lastOver: ['4', '1', '6', '0', '2', '1'],
    },
  });

  // Upcoming matches (dummy)
  for (let i = 1; i < 8; i++) {
    const team1 = teams[i % teams.length];
    const team2 = teams[(i + 1) % teams.length];
    const date = new Date();
    date.setDate(date.getDate() + i);

    matches.push({
      id: (i + 1).toString(),
      team1,
      team2,
      date: date.toISOString().split('T')[0],
      time: i % 2 === 0 ? '15:30' : '19:30',
      venue: venues[i % venues.length],
      status: 'upcoming',
    });
  }

  return matches;
}

// Fixed points table rows for the demo
const pointsTable: PointsTableEntry[] = [
  { position: 1, team: teams[0], matches: 10, wins: 8, losses: 2, points: 16, nrr: 0.75 },
  { position: 2, team: teams[1], matches: 10, wins: 7, losses: 3, points: 14, nrr: 0.42 },
  { position: 3, team: teams[2], matches: 10, wins: 6, losses: 4, points: 12, nrr: 0.18 },
  { position: 4, team: teams[3], matches: 10, wins: 6, losses: 4, points: 12, nrr: -0.05 },
  { position: 5, team: teams[4], matches: 10, wins: 5, losses: 5, points: 10, nrr: 0.32 },
  { position: 6, team: teams[5], matches: 10, wins: 4, losses: 6, points: 8, nrr: -0.28 },
  { position: 7, team: teams[6], matches: 10, wins: 3, losses: 7, points: 6, nrr: -0.65 },
  { position: 8, team: teams[7], matches: 10, wins: 2, losses: 8, points: 4, nrr: -0.89 },
];

/**
 * GET /api/scrape
 * Returns structured dummy data for the dashboard along with a disclaimer and timestamp.
 */
export async function GET() {
  const data = {
    matches: generateMatches(),
    pointsTable,
    generatedAt: new Date().toISOString(),
    disclaimer:
      'Web scraping of iplt20.com is not implemented due to legal and CORS restrictions. It would violate their terms of service, so only dummy data is used in this API.'
  };

  // Disable caching so the client polling always receives fresh data
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
} 