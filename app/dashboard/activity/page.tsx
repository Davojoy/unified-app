"use client";

import React from "react";

export default function ActivityLogPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Activity & Audit Log</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl">
            Monitor all financial and administrative changes in your account. Track user actions for compliance and security.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 px-4 py-2.5 text-sm font-semibold text-text-main dark:text-white shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined text-lg">download</span>
          Export CSV
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input 
            className="block w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-900 border border-border-light dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm text-text-main dark:text-white" 
            placeholder="Search by user, action, or entity ID..." 
            type="text" 
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['All Users', 'Action Type', 'Last 30 Days'].map((filter) => (
            <button key={filter} className="whitespace-nowrap flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-900 border border-border-light dark:border-gray-800 rounded-xl text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <span>{filter}</span>
              <span className="material-symbols-outlined text-sm text-gray-400">expand_more</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {/* Today Section */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary dark:text-gray-500 mb-4 px-1">Today</h3>
          <div className="space-y-3">
            <ActivityItem 
              user="Amara Kalu"
              action="created a new invoice for"
              target="Dangote Cement PLC"
              time="2 mins ago"
              icon="receipt"
              badge="Created"
              badgeColor="primary"
            />
            <ActivityItem 
              user="System"
              action="automatically synced statements from"
              target="GTBank Corporate"
              time="10:45 AM"
              icon="sync"
              badge="Sync"
              badgeColor="blue"
            />
            <ActivityItem 
              user="Chinedu Okafor"
              action="updated VAT settings for"
              target="Q3 Filing"
              time="09:15 AM"
              icon="settings"
              badge="Update"
              badgeColor="orange"
            />
          </div>
        </div>

        {/* Yesterday Section */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary dark:text-gray-500 mb-4 px-1">Yesterday</h3>
          <div className="space-y-3">
            <ActivityItem 
              user="Tunde Bakare"
              action="invited an external auditor"
              target="KPMG Nigeria"
              time="4:30 PM"
              icon="person_add"
              badge="Invite"
              badgeColor="primary"
            />
             <ActivityItem 
              user="Security Alert"
              action="blocked failed login attempt"
              target="IP: 192.168.1.XX"
              time="2:12 PM"
              icon="security"
              badge="Blocked"
              badgeColor="red"
            />
            <ActivityItem 
              user="Amara Kalu"
              action="deleted draft transaction"
              target="#TRX-990"
              time="11:05 AM"
              icon="delete"
              badge="Deleted"
              badgeColor="slate"
            />
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-10 pt-6 border-t border-border-light dark:border-gray-800 flex items-center justify-between">
        <p className="text-sm text-text-secondary dark:text-gray-500">
          Showing <span className="font-bold text-text-main dark:text-white">1-6</span> of <span className="font-bold text-text-main dark:text-white">124</span> results
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-border-light dark:border-gray-800 rounded-lg text-sm font-medium text-text-secondary dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50" disabled>
            Previous
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ user, action, target, time, icon, badge, badgeColor }: any) {
  const getBadgeClass = (color: string) => {
    switch (color) {
      case 'primary': return 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-emerald-400';
      case 'blue': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'orange': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'red': return 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-primary/30 transition-all hover:shadow-sm">
      <div className="flex items-start gap-4 md:items-center">
        <div className="size-10 shrink-0 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-secondary dark:text-gray-500">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex flex-col">
          <p className="text-sm text-text-main dark:text-gray-200">
            <span className="font-bold text-text-main dark:text-white">{user}</span> {action} <span className="font-bold text-text-main dark:text-white">{target}</span>
          </p>
          <div className="flex items-center gap-2 mt-1 text-xs text-text-secondary dark:text-gray-500 font-medium">
             <span>{time}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 pl-14 md:pl-0">
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getBadgeClass(badgeColor)}`}>
          {badge}
        </span>
      </div>
    </div>
  );
}
