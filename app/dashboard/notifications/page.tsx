"use client";

import React from "react";

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-light dark:border-gray-800">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Notifications Center</h1>
          <p className="text-text-secondary dark:text-gray-400 mt-1">Stay updated on your tax obligations and account activities.</p>
        </div>
        <button className="text-xs font-black text-primary hover:underline uppercase tracking-widest flex items-center gap-2 group">
          <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform">checklist</span>
          Mark all as read
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-border-light dark:border-gray-800">
         <button className="pb-4 text-xs font-black uppercase tracking-widest text-primary border-b-2 border-primary">All</button>
         <button className="pb-4 text-xs font-black uppercase tracking-widest text-text-secondary dark:text-gray-500 hover:text-text-main transition-colors flex items-center gap-2">
            Unread
            <span className="size-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">3</span>
         </button>
         <button className="pb-4 text-xs font-black uppercase tracking-widest text-text-secondary dark:text-gray-500 hover:text-text-main transition-colors">Tax Alerts</button>
         <button className="pb-4 text-xs font-black uppercase tracking-widest text-text-secondary dark:text-gray-500 hover:text-text-main transition-colors">Archived</button>
      </div>

      <div className="space-y-10">
        {/* Today */}
        <div className="space-y-6">
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary dark:text-gray-600">Today</span>
              <div className="h-px bg-border-light dark:bg-gray-800 flex-1"></div>
           </div>
           
           <NotificationItem 
             type="URGENT"
             icon="shield"
             title="FIRS VAT Filing Deadline"
             desc="Your monthly VAT filing for October is due in 3 days. Please review your prepared statement to avoid penalties."
             time="Due: Nov 21, 2023"
             action="Review Filing"
           />

           <NotificationItem 
             type="INFO"
             icon="description"
             title="Bank Statement Analysis Complete"
             desc="We have successfully parsed your GTBank statement for September. 42 transactions categorized automatically."
             time="2 hours ago"
           />

           <NotificationItem 
             type="ACTION"
             icon="group_add"
             title="Accountant Access Request"
             desc="Adeola & Co. Auditors has requested read-only access to your 2023 financial records for auditing purposes."
             time="4 hours ago"
             hasApproval
           />
        </div>

        {/* Yesterday */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 pt-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary dark:text-gray-600">Yesterday</span>
              <div className="h-px bg-border-light dark:bg-gray-800 flex-1"></div>
           </div>

           <NotificationItem 
             type="WARNING"
             icon="warning"
             title="Uncategorized Transaction Detected"
             desc="A transfer of ₦450,000.00 from 'Zenith Bank - Current' requires a category assignment."
             time="Yesterday"
             action="Categorize Now"
             opacity="opacity-75 hover:opacity-100"
           />

           <NotificationItem 
             type="SUCCESS"
             icon="payments"
             title="Invoice #INV-2023-009 Paid"
             desc="Payment of ₦1,250,000.00 received from Lagos State Government for Consultancy Services."
             time="Yesterday"
             opacity="opacity-75 hover:opacity-100"
           />
        </div>
      </div>
    </div>
  );
}

function NotificationItem({ type, icon, title, desc, time, action, opacity, hasApproval }: any) {
  const isUrgent = type === 'URGENT';
  const isWarning = type === 'WARNING';
  const isAction = type === 'ACTION';

  return (
    <div className={`group relative bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 p-6 shadow-sm hover:shadow-xl transition-all duration-300 ${isUrgent ? 'border-primary/30 ring-1 ring-primary/5' : ''} ${opacity || ''}`}>
      {isUrgent && <div className="absolute top-0 left-0 w-1.5 h-full bg-primary rounded-l-2xl"></div>}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="shrink-0">
           <div className={`size-12 rounded-xl flex items-center justify-center border transition-colors ${
             isUrgent ? 'bg-primary/10 text-primary border-primary/20' : 
             isWarning ? 'bg-amber-50 dark:bg-amber-900/10 text-amber-600 border-amber-100 dark:border-amber-900/20' :
             isAction ? 'bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 border-indigo-100 dark:border-indigo-900/20' :
             'bg-gray-50 dark:bg-gray-800 text-text-secondary border-border-light dark:border-gray-700'
           }`}>
              <span className="material-symbols-outlined text-[24px]">{icon}</span>
           </div>
        </div>
        <div className="flex-1 min-w-0">
           <div className="flex items-start justify-between gap-4 mb-2">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-text-main dark:text-white leading-tight">{title}</h3>
                <p className="text-sm text-text-secondary dark:text-gray-400 leading-relaxed max-w-2xl">{desc}</p>
              </div>
              <div className="shrink-0 text-right space-y-2">
                 {isUrgent && <span className="px-2 py-0.5 rounded-lg bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest border border-primary/20">Urgent</span>}
                 <p className="text-[10px] font-bold text-text-secondary dark:text-gray-600 uppercase tracking-widest whitespace-nowrap">{time}</p>
              </div>
           </div>
           
           {(action || hasApproval) && (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                 {action && (
                    <button className="bg-primary hover:bg-primary/90 text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
                       {action}
                       <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                 )}
                 {hasApproval && (
                    <>
                      <button className="bg-text-main dark:bg-white text-white dark:text-text-main text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-black/5 hover:opacity-90">
                         Approve Access
                      </button>
                      <button className="text-[10px] font-black text-text-secondary hover:text-rose-500 transition-colors uppercase tracking-widest px-5 py-2.5 rounded-xl border border-border-light dark:border-gray-800">
                         Decline
                      </button>
                    </>
                 )}
              </div>
           )}
        </div>
      </div>
    </div>
  );
}
