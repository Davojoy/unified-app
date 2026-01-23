"use client";

import React from "react";

export default function DocumentVaultPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Document Vault</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-lg">
            Securely store and manage your tax certificates, audit reports, and financial statements.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-border-light dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-semibold text-text-main dark:text-white shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="material-symbols-outlined text-lg">create_new_folder</span>
            New Folder
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
            <span className="material-symbols-outlined text-lg">upload_file</span>
            Upload Document
          </button>
        </div>
      </div>

      {/* Main Content: Sidebar + Explorer */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Categories Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 overflow-hidden">
             <div className="p-4 border-b border-border-light dark:border-gray-800">
                <h3 className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Categories</h3>
             </div>
             <nav className="p-2 flex flex-col gap-1">
                {[
                  { label: "All Documents", icon: "folder_open", count: "48", active: true },
                  { label: "Tax Certificates", icon: "verified", count: "12" },
                  { label: "Audit Reports", icon: "fact_check", count: "8" },
                  { label: "Financial Records", icon: "account_balance", count: "24" },
                  { label: "Legal Docs", icon: "gavel", count: "4" },
                ].map((cat) => (
                  <button key={cat.label} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${cat.active ? 'bg-primary/10 text-primary font-bold' : 'text-text-main dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                      <span>{cat.label}</span>
                    </div>
                    <span className="text-[10px] font-bold opacity-50">{cat.count}</span>
                  </button>
                ))}
             </nav>
          </div>

          <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-5 border border-primary/10">
             <div className="flex items-center gap-3 mb-3 text-primary">
                <span className="material-symbols-outlined">storage</span>
                <span className="text-sm font-bold">Storage Usage</span>
             </div>
             <div className="h-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden mb-2">
                <div className="h-full w-[65%] bg-primary rounded-full"></div>
             </div>
             <p className="text-[10px] text-text-secondary dark:text-gray-500 font-bold uppercase tracking-tight">
                6.5 GB of 10 GB used
             </p>
          </div>
        </aside>

        {/* Explorer Area */}
        <div className="flex-1 space-y-6">
           {/* Search & Bulk Actions */}
           <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                  <span className="material-symbols-outlined text-lg">search</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-border-light dark:border-gray-800 rounded-xl text-sm placeholder:text-gray-500 text-text-main dark:text-white focus:ring-2 focus:ring-primary/20 outline-none" 
                  placeholder="Search vault..." 
                  type="text" 
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-900 border border-border-light dark:border-gray-800 rounded-xl text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shrink-0">
                <span className="material-symbols-outlined text-lg">filter_list</span>
                <span>Filters</span>
              </button>
           </div>

           {/* Folders (Small Grid) */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "2023 Tax Returns", count: "12 files", color: "blue" },
                { name: "Payroll Slips", count: "45 files", color: "amber" },
                { name: "Bank Statements", count: "24 files", color: "emerald" },
                { name: "Vendor Invoices", count: "89 files", color: "indigo" },
              ].map((folder) => (
                <div key={folder.name} className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-border-light dark:border-gray-800 hover:border-primary/30 transition-all cursor-pointer group shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="material-symbols-outlined text-3xl text-primary/60 group-hover:text-primary transition-colors">folder</span>
                    <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-text-main transition-all">
                       <span className="material-symbols-outlined text-lg">more_horiz</span>
                    </button>
                  </div>
                  <h4 className="text-sm font-bold text-text-main dark:text-white truncate">{folder.name}</h4>
                  <p className="text-[10px] text-text-secondary dark:text-gray-500 font-medium uppercase mt-1">{folder.count}</p>
                </div>
              ))}
           </div>

           {/* Files Table */}
           <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
             <div className="p-4 border-b border-border-light dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                <h3 className="text-sm font-bold text-text-main dark:text-white">Recent Documents</h3>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border-light dark:border-gray-800">
                      <th className="px-6 py-4 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Name</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Size</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Uploaded</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Type</th>
                      <th className="px-6 py-4 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-gray-800">
                    {[
                      { name: "VAT_Return_Oct23.pdf", size: "1.2 MB", date: "Oct 24, 2023", type: "PDF", icon: "description" },
                      { name: "Company_TIN_Cert.jpg", size: "450 KB", date: "Oct 20, 2023", type: "IMAGE", icon: "image" },
                      { name: "Audit_Report_FY22.xlsx", size: "4.5 MB", date: "Oct 15, 2023", type: "EXCEL", icon: "table_chart" },
                      { name: "FIRS_Receipt_#9920.pdf", size: "890 KB", date: "Oct 12, 2023", type: "PDF", icon: "description" },
                    ].map((file) => (
                      <tr key={file.name} className="group hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary/60">{file.icon}</span>
                            <span className="text-sm font-medium text-text-main dark:text-gray-200">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs text-text-secondary dark:text-gray-500 font-medium">{file.size}</td>
                        <td className="px-6 py-4 text-xs text-text-secondary dark:text-gray-500 font-medium">{file.date}</td>
                        <td className="px-6 py-4">
                          <span className="bg-gray-100 dark:bg-gray-800 text-text-secondary dark:text-gray-400 px-2 py-0.5 rounded text-[10px] font-bold">{file.type}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="p-1 text-gray-400 hover:text-text-main dark:hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                              <span className="material-symbols-outlined">more_vert</span>
                           </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
