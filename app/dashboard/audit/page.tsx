"use client";

import React, { useState } from "react";

export default function AuditCompliancePage() {
  const [activeTab, setActiveTab] = useState("pre-audit");

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Audit & Compliance Center</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-lg">
            Complete your audit requirements and year-end closing tasks to remain 100% compliant.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center gap-2 bg-text-main dark:bg-white text-white dark:text-black text-sm font-bold px-5 py-3 rounded-xl shadow-lg transition-all hover:opacity-90">
            <span className="material-symbols-outlined text-[20px]">download</span>
            Compliance Guide
          </button>
          <button className="inline-flex items-center gap-2 bg-primary text-white text-sm font-bold px-5 py-3 rounded-xl shadow-lg shadow-primary/20 transition-all hover:bg-primary/90">
             <span className="material-symbols-outlined text-[20px]">verified_user</span>
             Request Audit Review
          </button>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 p-8 shadow-xl shadow-black/5 flex flex-col md:flex-row items-center gap-10">
          <div className="relative shrink-0 flex items-center justify-center">
            <svg className="h-40 w-40 transform -rotate-90">
              <circle className="text-gray-100 dark:text-gray-800" cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="12" />
              <circle className="text-primary" cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="12" strokeDasharray="440" strokeDashoffset="198" strokeLinecap="round" />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black text-text-main dark:text-white">55%</span>
                <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Done</span>
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
               <h3 className="text-xl font-bold text-text-main dark:text-white">Your Compliance Score</h3>
               <p className="text-sm text-text-secondary dark:text-gray-400">You've completed 15 of 27 requirements. Reaching 80% significantly reduces your audit risk.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-gray-700">
                <p className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest mb-1">Critical Tasks</p>
                <p className="text-xl font-black text-rose-500">4 Remaining</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-gray-700">
                <p className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest mb-1">Next Deadline</p>
                <p className="text-xl font-black text-text-main dark:text-white">Oct 30</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
           <div className="p-6 rounded-2xl bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px]">auto_awesome</span>
              </div>
              <h4 className="font-bold text-lg mb-2 relative z-10">AI Pre-Audit Check</h4>
              <p className="text-xs text-indigo-100 mb-4 relative z-10">Run our AI analysis to detect inconsistencies in your ledger before the auditors do.</p>
              <button className="relative z-10 bg-white/20 hover:bg-white/30 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Start Scan</button>
           </div>
           <div className="p-6 rounded-2xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm flex items-center gap-4">
              <div className="shrink-0 size-12 bg-amber-50 dark:bg-amber-900/10 rounded-xl flex items-center justify-center text-amber-600">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-text-main dark:text-white">Missing Documents</h4>
                <p className="text-xs text-text-secondary dark:text-gray-500">3 critical receipts missing for expenses over ₦100k.</p>
              </div>
           </div>
        </div>
      </div>

      {/* Checklist Sections */}
      <div className="space-y-12 mt-4">
        <ChecklistSection 
            title="Corporate Identity & VAT" 
            icon="business" 
            progress="2/2" 
            status="Complete"
            items={[
                { label: "Certificate of Incorporation (CAC 1.1)", desc: "RC: 1298492 • Verified", type: "file", status: "VERIFIED" },
                { label: "TIN Validation", desc: "Successfully verified against JTB database", type: "check", status: "VERIFIED" }
            ]}
        />

        <ChecklistSection 
            title="Income & Reconciliation" 
            icon="payments" 
            progress="1/3" 
            status="Warning"
            items={[
                { label: "Bank Statements (Last 12 Months)", desc: "Ensure all pages are included. Last upload was incomplete.", type: "upload", status: "ACTION_REQUIRED" },
                { label: "Invoice Sequence Check", desc: "Verify no gaps in invoice numbering #001 - #450.", type: "link", status: "PENDING" },
                { label: "VAT Output Schedule", desc: "Generated from transactions. Total: ₦4.5M", type: "gen", status: "COMPLETED" }
            ]}
        />

        <ChecklistSection 
            title="Expense Evidence" 
            icon="receipt_long" 
            progress="0/3" 
            status="Missing"
            items={[
                { label: "Staff Payroll Schedules", desc: "Needs to match LIRS annual returns.", type: "upload", status: "MISSING" },
                { label: "Vendor Receipts (> ₦50,000)", desc: "Required for all high-value expense claims.", type: "link", status: "PENDING" },
                { label: "WHT Credit Notes", desc: "Evidence of Withholding Tax suffered.", type: "upload", status: "MISSING" }
            ]}
        />
      </div>
    </div>
  );
}

function ChecklistSection({ title, icon, progress, status, items }: any) {
  const isComplete = status === 'Complete';
  const isWarning = status === 'Warning';
  const isMissing = status === 'Missing';

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl font-bold text-text-main dark:text-white flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isComplete ? 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600' : isWarning ? 'bg-amber-50 dark:bg-amber-900/10 text-amber-600' : 'bg-gray-50 dark:bg-gray-800 text-gray-500'}`}>
            <span className="material-symbols-outlined text-xl">{icon}</span>
          </div>
          {title}
        </h2>
        <div className="flex items-center gap-3">
           <span className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">{progress} Completed</span>
           <div className={`size-2 rounded-full ${isComplete ? 'bg-emerald-500' : isWarning ? 'bg-amber-500' : 'bg-gray-400'}`}></div>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 overflow-hidden shadow-xl shadow-black/5 divide-y divide-border-light dark:divide-gray-800">
        {items.map((item: any, idx: number) => (
          <ChecklistItem key={idx} {...item} />
        ))}
      </div>
    </section>
  );
}

function ChecklistItem({ label, desc, type, status }: any) {
  const isVerified = status === 'VERIFIED' || status === 'COMPLETED';
  const isAction = status === 'ACTION_REQUIRED' || status === 'MISSING';
  
  return (
    <div className={`group flex flex-col md:flex-row md:items-center p-6 gap-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all ${isAction ? 'border-l-4 border-l-rose-500' : ''}`}>
      <div className="shrink-0">
        <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${isVerified ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300 dark:border-gray-700'}`}>
          {isVerified && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <p className={`text-base font-bold ${isVerified ? 'text-text-main dark:text-white' : 'text-text-main dark:text-white'}`}>{label}</p>
          {status === 'VERIFIED' && <span className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-black tracking-widest uppercase">Verified</span>}
          {status === 'ACTION_REQUIRED' && <span className="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-[10px] font-black tracking-widest uppercase">Action Required</span>}
          {status === 'MISSING' && <span className="px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 text-[10px] font-black tracking-widest uppercase text-nowrap">Document Missing</span>}
          {status === 'PENDING' && <span className="px-2 py-0.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 text-[10px] font-black tracking-widest uppercase">Pending</span>}
        </div>
        <p className="text-sm text-text-secondary dark:text-gray-400 font-medium">{desc}</p>
      </div>
      <div className="flex items-center gap-3 pl-12 md:pl-0">
        {type === 'file' || type === 'gen' ? (
          <button className="p-2 text-text-secondary dark:text-gray-500 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        ) : type === 'upload' ? (
          <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs rounded-xl transition-all">
            <span className="material-symbols-outlined text-lg">upload_file</span>
            Upload
          </button>
        ) : (
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-text-main dark:text-white font-bold text-xs rounded-xl transition-all">
             <span className="material-symbols-outlined text-lg">link</span>
             Connect Vault
          </button>
        )}
      </div>
    </div>
  );
}
