'use client'

import React from 'react';

/** Props for a small stat card used on the overview grid */
interface StatsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
  color: string; // Tailwind background utility for the icon container
}

/**
 * Generic stat card showing a prominent value, label, optional subtitle
 * and a colored icon background.
 */
export function StatsCard({ icon, title, value, subtitle, color }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
        <div>
          <div className="text-2xl font-bold text-gray-900">{value}</div>
          <div className="text-sm font-medium text-gray-600">{title}</div>
          {subtitle && <div className="text-xs text-gray-500">{subtitle}</div>}
        </div>
      </div>
    </div>
  );
} 