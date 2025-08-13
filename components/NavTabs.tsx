'use client'

import React from 'react';
import { BarChart3, Calendar, Trophy } from 'lucide-react';

/** Identifiers for available main navigation tabs */
type TabId = 'overview' | 'schedule' | 'table';

interface NavTabsProps {
  /** Currently active tab */
  activeTab: TabId;
  /** Handler invoked when user clicks a different tab */
  onChange: (tab: TabId) => void;
}

/**
 * NavTabs renders the sticky tab bar used to switch between
 * Overview, Schedule and Points Table sections.
 */
export function NavTabs({ activeTab, onChange }: NavTabsProps) {
  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'schedule' as const, label: 'Schedule', icon: <Calendar className="w-4 h-4" /> },
    { id: 'table' as const, label: 'Points Table', icon: <Trophy className="w-4 h-4" /> },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
} 