/**
 * Shared IPL domain types used across UI components and the API route.
 * Keep these interfaces in sync with the data returned by `/api/scrape`.
 */

/** Basic information about an IPL team */
export interface Team {
  name: string;
  shortName: string;
  logo: string; // Emoji or URL for the team's logo/mark
  primaryColor: string; // Tailwind color token used for UI accents
}

/** Representation of a single match, including optional live details */
export interface Match {
  id: string;
  team1: Team;
  team2: Team;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // Local time string (HH:mm)
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string; // Present when status is completed
  liveScore?: {
    team1Score: string; // e.g., "156/4"
    team2Score: string; // e.g., "89/2"
    overs: string; // e.g., "12.3"
    currentBatsman: string[];
    currentBowler: string;
    lastOver: string[]; // Ball-by-ball symbols for previous over
  };
}

/** Row in the league points table */
export interface PointsTableEntry {
  position: number;
  team: Team;
  matches: number;
  wins: number;
  losses: number;
  points: number;
  nrr: number; // Net Run Rate
} 