'use client'

import React from 'react';
import { Trophy, Wifi, WifiOff } from 'lucide-react';

/** Props for the application header */
interface AppHeaderProps {
  /** Whether the browser is currently online */
  isOnline: boolean;
  /** Timestamp of the last data refresh */
  lastUpdated: Date;
}

/**
 * AppHeader renders the top bar with branding, connection status,
 * and a small "last updated" timestamp.
 */
export function AppHeader({ isOnline, lastUpdated }: AppHeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">IPL 2025</h1>
              <p className="text-xs text-gray-500">Live Dashboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-green-500" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-500" />
              )}
              <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline'}</span>
            </div>
            <div className="text-xs text-gray-500 hidden sm:block">
              Updated: {lastUpdated.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
} 