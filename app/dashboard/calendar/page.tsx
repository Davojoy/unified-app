"use client";

import React from "react";

export default function TaxCalendarPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-main dark:text-white">Tax Calendar</h1>
          <p className="text-text-secondary dark:text-gray-400 text-base max-w-lg">
            Manage your Nigerian fiscal deadlines and tax obligations.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 rounded-lg shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-semibold text-text-main dark:text-white">
            <span className="material-symbols-outlined text-[20px] text-text-secondary">download</span>
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg shadow-lg shadow-primary/20 transition-all text-sm font-bold">
            <span className="material-symbols-outlined text-[20px]">add</span>
            New Filing
          </button>
        </div>
      </div>

      {/* Split View Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Calendar */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl shadow-black/5 p-6 border border-border-light dark:border-gray-800">
            {/* Month Selector */}
            <div className="flex items-center justify-between mb-8">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-text-main dark:text-white">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <h3 className="text-lg font-bold text-text-main dark:text-white uppercase tracking-wider">October 2023</h3>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-text-main dark:text-white">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-y-2 mb-6">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                <div key={day} className="text-center text-[10px] font-bold text-text-secondary dark:text-gray-600 uppercase tracking-widest">{day}</div>
              ))}
              
              {/* Simplified Days Grid */}
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1;
                const isToday = day === 13;
                const isUrgent = day === 14;
                const hasStandard = day === 21 || day === 5;
                const isCompleted = day === 10;

                return (
                  <button key={day} className="h-10 w-full flex flex-col items-center justify-center relative group">
                    <div className={`size-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      isToday ? 'bg-primary text-white shadow-lg' : 
                      isCompleted ? 'text-gray-300 dark:text-gray-700 line-through' :
                      isUrgent ? 'text-rose-500 font-bold' :
                      'text-text-main dark:text-gray-400 group-hover:bg-gray-100 dark:group-hover:bg-gray-800'
                    }`}>
                      {day}
                    </div>
                    {isUrgent && <span className="absolute bottom-1.5 size-1 rounded-full bg-rose-500"></span>}
                    {hasStandard && <span className="absolute bottom-1.5 size-1 rounded-full bg-emerald-500"></span>}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-6 border-t border-border-light dark:border-gray-800 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase">Standard</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-rose-500"></div>
                <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase">Urgent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-primary"></div>
                <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase">Today</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 flex flex-col items-center text-center">
             <div className="size-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4 text-emerald-600">
                <span className="material-symbols-outlined text-3xl">verified</span>
             </div>
             <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400">100% Tax Compliant</p>
             <p className="text-xs text-emerald-600/80 dark:text-emerald-500/80 mt-1">You are up to date with all FIRS regulations this quarter.</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Agenda Feed */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-8">
          {/* Urgent Deadlines */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-rose-500">warning</span>
              Attention Required
            </h2>
            <div className="relative overflow-hidden rounded-2xl bg-rose-500 shadow-xl shadow-rose-500/20 p-6 group cursor-pointer transition-all hover:scale-[1.01]">
                <div className="absolute -right-8 -top-8 size-32 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                   <div className="space-y-2">
                      <div className="flex items-center gap-2">
                         <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">CIT</span>
                         <span className="text-white/80 text-xs font-semibold uppercase tracking-wide">Company Income Tax</span>
                      </div>
                      <p className="text-white text-2xl font-black">Due Tomorrow, Oct 14</p>
                      <p className="text-white/80 text-sm font-medium">Estimated Liability: ₦ 450,200.00</p>
                   </div>
                   <button className="bg-white text-rose-500 hover:bg-gray-50 font-black py-3 px-6 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 group/btn">
                      File Now
                      <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                   </button>
                </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="space-y-4">
             <h2 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">event_upcoming</span>
              Upcoming Deadlines
            </h2>
            <AgendaCard 
              month="OCT" 
              day="21" 
              title="VAT Filing" 
              desc="Monthly filing for September 2023 sales." 
              type="ROUTINE" 
              action="Start Filing" 
            />
            <AgendaCard 
              month="OCT" 
              day="25" 
              title="WHT Remittance" 
              desc="Withholding Tax on vendor payments." 
              type="VENDOR" 
              action="View Details" 
              isSecondary
            />
          </div>

          {/* Completed */}
          <div className="space-y-4">
             <h2 className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest pl-1">
               Completed this month
             </h2>
             <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-5 border border-dashed border-border-light dark:border-gray-800">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center">
                        <span className="material-symbols-outlined text-xl">check</span>
                      </div>
                      <div>
                         <h3 className="text-text-main dark:text-gray-300 font-bold line-through decoration-text-secondary/50">PAYE Remittance</h3>
                         <p className="text-text-secondary dark:text-gray-500 text-xs mt-0.5">Filed on Oct 10th • Ref: #TX-99283</p>
                      </div>
                   </div>
                   <button className="text-primary text-xs font-bold hover:underline">Download Receipt</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgendaCard({ month, day, title, desc, type, action, isSecondary }: any) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg shadow-black/5 p-6 border border-border-light dark:border-gray-800 hover:border-primary/30 transition-all hover:shadow-xl group">
      <div className="flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
        <div className="flex items-center gap-5">
           <div className="flex flex-col items-center justify-center size-16 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-gray-700">
              <span className="text-[10px] font-black text-primary tracking-tighter">{month}</span>
              <span className="text-2xl font-black text-text-main dark:text-white leading-none">{day}</span>
           </div>
           <div className="space-y-1">
              <div className="flex items-center gap-2">
                 <h3 className="text-[#121614] dark:text-white text-lg font-black">{title}</h3>
                 <span className="bg-gray-100 dark:bg-gray-800 text-text-secondary dark:text-gray-400 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider">{type}</span>
              </div>
              <p className="text-text-secondary dark:text-gray-400 text-sm font-medium">{desc}</p>
           </div>
        </div>
        <button className={`h-11 px-6 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 min-w-[140px] group/item ${
          isSecondary ? 'bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 text-text-main dark:text-white hover:border-primary' : 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/10'
        }`}>
           {action}
           {!isSecondary && <span className="material-symbols-outlined text-lg group-hover/item:translate-x-0.5 transition-transform">chevron_right</span>}
        </button>
      </div>
    </div>
  );
}
