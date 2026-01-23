"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function TransactionsPage() {
  const [selectedItems, setSelectedItems] = useState<number[]>([1, 2, 4]);

  return (
    <div className="flex flex-col min-h-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <Link href="/dashboard" className="hover:underline">Back to Dashboard</Link>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Transactions</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-xl">
            Review, categorize, and manage your business financial records for accurate tax filing.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-border-light dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-semibold text-text-main dark:text-white shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="material-symbols-outlined text-lg">file_upload</span>
            Import
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-border-light dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm font-semibold text-text-main dark:text-white shadow-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="material-symbols-outlined text-lg">download</span>
            Export Data
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-lg">check_circle</span>
            Mark All Reviewed
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-text-secondary dark:text-gray-400">Uncategorized Items</p>
            <span className="material-symbols-outlined text-orange-500 text-xl">warning</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-text-main dark:text-white">12</p>
            <span className="text-xs font-medium text-orange-600 bg-orange-50 dark:bg-orange-900/30 px-2 py-0.5 rounded-full">Action Needed</span>
          </div>
        </div>
        <div className="rounded-xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-text-secondary dark:text-gray-400">Total Expenses (Oct)</p>
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
          </div>
          <p className="text-3xl font-bold text-text-main dark:text-white">₦ 1,250,400</p>
        </div>
        <div className="rounded-xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-text-secondary dark:text-gray-400">Review Progress</p>
            <span className="material-symbols-outlined text-emerald-500 text-xl">trending_up</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-text-main dark:text-white">85%</p>
            <div className="h-2 flex-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div className="h-full w-[85%] rounded-full bg-emerald-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* Advanced Filters Sidebar (Embedded) */}
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-border-light dark:border-gray-800 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-base flex items-center gap-2 text-text-main dark:text-white">
                <span className="material-symbols-outlined text-gray-400 text-lg">filter_alt</span>
                Filters
              </h3>
              <button className="text-xs font-semibold text-primary hover:underline">Reset</button>
            </div>

            <div className="space-y-6">
              {/* Date Range */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Date Range</h4>
                <div className="grid grid-cols-1 gap-2">
                   <select className="w-full bg-gray-50 dark:bg-gray-800 border-border-light dark:border-gray-700 rounded-lg p-2 text-sm text-text-main dark:text-white outline-none focus:ring-1 focus:ring-primary">
                      <option>Current Month (Oct 2023)</option>
                      <option>Last Month (Sept 2023)</option>
                      <option>Last 3 Months</option>
                      <option>Custom Range</option>
                   </select>
                </div>
              </div>

              {/* Amount Range */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Amount (₦)</h4>
                <div className="relative h-1 w-full bg-gray-200 dark:bg-gray-700 rounded mt-4">
                  <div className="absolute left-[10%] right-[30%] top-0 bottom-0 bg-primary rounded"></div>
                  <div className="absolute left-[10%] top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-primary rounded-full shadow-sm cursor-pointer"></div>
                  <div className="absolute right-[30%] top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-primary rounded-full shadow-sm cursor-pointer"></div>
                </div>
                <div className="flex items-center justify-between text-[10px] font-medium text-text-secondary dark:text-gray-500">
                  <span>₦1,000</span>
                  <span>₦5M+</span>
                </div>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Status</h4>
                <div className="flex flex-col gap-2">
                  {['All', 'Categorized', 'Uncategorized', 'Deductible'].map((status) => (
                    <label key={status} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="status" 
                        defaultChecked={status === 'All'}
                        className="w-4 h-4 text-primary focus:ring-primary dark:bg-gray-800 dark:border-gray-700" 
                      />
                      <span className="text-sm text-text-main dark:text-gray-300 group-hover:text-primary transition-colors">{status}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Table/Results Area */}
        <div className="flex-1 space-y-4">
          {/* Search and Quick Filters */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-border-light dark:border-gray-800 p-2 shadow-xs flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-400">search</span>
              </div>
              <input 
                className="block w-full pl-10 pr-4 py-2 bg-transparent border-none focus:ring-0 text-text-main dark:text-white placeholder:text-gray-500 text-sm" 
                placeholder="Search by vendor, reference, or amount..." 
                type="text" 
              />
            </div>
            <div className="flex items-center gap-2 pr-2">
               <button className="flex h-8 items-center px-4 rounded-full bg-primary/10 text-primary text-xs font-bold">All</button>
               <button className="flex h-8 items-center px-4 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary dark:text-gray-400 text-xs font-bold transition-colors">Income</button>
               <button className="flex h-8 items-center px-4 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary dark:text-gray-400 text-xs font-bold transition-colors">Expenses</button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-border-light dark:border-gray-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-light dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="w-12 px-6 py-4">
                      <input type="checkbox" className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-primary focus:ring-primary dark:bg-gray-800" />
                    </th>
                    <th className="px-4 py-4 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-4 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-4 py-4 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-4 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider text-right">Amount</th>
                    <th className="px-4 py-4 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-wider text-center">Status</th>
                    <th className="w-10 px-4 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-gray-800">
                  {/* Sample Rows */}
                  {[
                    { id: 1, date: "Oct 24, 2023", desc: "GTBank Transfer - Paystack Checkout", amount: "₦ 45,000.00", category: "Select Category", status: "Review Needed", type: "expense", ref: "0923849283" },
                    { id: 2, date: "Oct 22, 2023", desc: "EbonyLife Place - Lunch Meeting", amount: "₦ 18,500.00", category: "Meals & Ent.", status: "Categorized", type: "expense" },
                    { id: 3, date: "Oct 20, 2023", desc: "MainOne Cable Service", amount: "₦ 120,000.00", category: "Utilities", status: "Categorized", type: "expense" },
                    { id: 4, date: "Oct 18, 2023", desc: "Client Payment - Inv #088", amount: "₦ 850,000.00", category: "Consulting", status: "Categorized", type: "income" },
                    { id: 5, date: "Oct 15, 2023", desc: "Shoprite Lekki - Office Supplies", amount: "₦ 12,250.00", category: "Office Supplies", status: "Categorized", type: "expense" },
                  ].map((item) => (
                    <tr key={item.id} className={`group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${selectedItems.includes(item.id) ? 'bg-primary/5 dark:bg-primary/10' : ''}`}>
                      <td className="px-6 py-4">
                        <input 
                          type="checkbox" 
                          checked={selectedItems.includes(item.id)}
                          onChange={() => {
                            if (selectedItems.includes(item.id)) {
                              setSelectedItems(selectedItems.filter(i => i !== item.id));
                            } else {
                              setSelectedItems([...selectedItems, item.id]);
                            }
                          }}
                          className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-primary focus:ring-primary dark:bg-gray-800" 
                        />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-text-secondary dark:text-gray-400">{item.date}</td>
                      <td className="px-4 py-4">
                        <div className="text-sm font-semibold text-text-main dark:text-white">{item.desc}</div>
                        {item.ref && <div className="text-[10px] text-text-secondary dark:text-gray-500">Ref: {item.ref}</div>}
                      </td>
                      <td className="px-4 py-4">
                        <button className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${item.category === 'Select Category' ? 'border-dashed border-primary/50 text-primary hover:bg-primary/5' : 'border-border-light dark:border-gray-700 text-text-main dark:text-gray-300 hover:border-primary'}`}>
                          {item.category}
                          <span className="material-symbols-outlined text-sm">expand_more</span>
                        </button>
                      </td>
                      <td className={`px-4 py-4 text-right text-sm font-bold tabular-nums ${item.type === 'income' ? 'text-emerald-600' : 'text-text-main dark:text-white'}`}>
                        {item.type === 'income' ? '+' : '-'} {item.amount}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${item.status === 'Review Needed' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button className="p-1 text-gray-400 hover:text-text-main dark:hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                          <span className="material-symbols-outlined">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="bg-gray-50 dark:bg-gray-800/20 px-6 py-4 border-t border-border-light dark:border-gray-800 flex items-center justify-between">
              <span className="text-xs text-text-secondary dark:text-gray-500">Showing 1-5 of 128 items</span>
              <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="size-8 rounded bg-primary text-white text-xs font-bold">1</button>
                <button className="size-8 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary dark:text-gray-400 text-xs font-medium">2</button>
                <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedItems.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center justify-between rounded-xl bg-gray-900 dark:bg-gray-800 p-2 pl-6 shadow-2xl ring-1 ring-white/10">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center size-6 rounded bg-primary/20 text-primary text-xs font-bold">
                {selectedItems.length}
              </div>
              <span className="text-sm font-medium text-white">Items selected</span>
              <div className="h-4 w-px bg-gray-700 hidden sm:block"></div>
              <span className="text-sm text-gray-400 hidden sm:inline">Total: <span className="text-white font-bold">₦ 66,900.00</span></span>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-lg">folder</span>
                <span className="hidden sm:inline">Categorize</span>
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-lg">done_all</span>
                <span>Approve</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
