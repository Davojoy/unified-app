"use client";

import React from "react";

export default function BillingPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Subscription & Billing</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-lg">
            Manage your plan, billing history, and payment methods for Bookkeep NG.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Plan & Payment */}
        <div className="lg:col-span-8 space-y-8">
          {/* Current Plan Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
             <div className="p-8 flex flex-col sm:flex-row justify-between gap-6">
                <div className="space-y-4">
                   <div className="flex items-center gap-2">
                     <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">Active Plan</span>
                   </div>
                   <h2 className="text-3xl font-black text-text-main dark:text-white">Business Pro Plan</h2>
                   <p className="text-text-secondary dark:text-gray-400 text-sm max-w-md">
                      Ultimate accounting for growing businesses. Includes AI assistant, multi-user access, and priority support.
                   </p>
                   <div className="flex items-center gap-6 pt-2">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-tight">Price</span>
                         <span className="text-lg font-bold text-text-main dark:text-white">₦ 25,000 / month</span>
                      </div>
                      <div className="h-8 w-px bg-border-light dark:bg-gray-800"></div>
                      <div className="flex flex-col">
                         <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-tight">Next Renewal</span>
                         <span className="text-lg font-bold text-text-main dark:text-white">Nov 12, 2023</span>
                      </div>
                   </div>
                </div>
                <div className="flex flex-col gap-3 shrink-0">
                   <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all text-sm">
                      Upgrade Plan
                   </button>
                   <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 text-text-main dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-sm">
                      Cancel Subscription
                   </button>
                </div>
             </div>
             <div className="bg-gray-50 dark:bg-gray-800/30 px-8 py-4 border-t border-border-light dark:border-gray-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">info</span>
                <p className="text-[11px] font-medium text-text-secondary dark:text-gray-400">
                  You are currently using 4 out of 10 user seats available in your plan.
                </p>
             </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 p-8">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-text-main dark:text-white">Payment Methods</h3>
                <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                   <span className="material-symbols-outlined text-lg">add</span>
                   Add New
                </button>
             </div>
             <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/5">
                   <div className="flex items-center gap-4">
                      <div className="size-12 rounded-lg bg-white dark:bg-gray-800 border border-border-light dark:border-gray-700 flex items-center justify-center">
                         <div className="size-6 bg-[#eb001b] rounded-full relative overflow-hidden">
                            <div className="absolute top-0 right-0 size-6 bg-[#f79e1b] translate-x-3"></div>
                         </div>
                      </div>
                      <div>
                         <p className="text-sm font-bold text-text-main dark:text-white">Mastercard ending in 8842</p>
                         <p className="text-xs text-text-secondary dark:text-gray-500">Expires 12/26 • Default</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4 mt-4 sm:mt-0">
                      <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[10px] font-bold tracking-widest">DEFAULT</span>
                      <button className="text-text-secondary dark:text-gray-500 hover:text-text-main dark:hover:text-white transition-colors">
                         <span className="material-symbols-outlined">more_horiz</span>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Billing History */}
        <div className="lg:col-span-4 flex flex-col gap-8">
           <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
             <div className="p-6 border-b border-border-light dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30">
                <h3 className="text-sm font-bold text-text-main dark:text-white">Recent Invoices</h3>
             </div>
             <div className="divide-y divide-border-light dark:divide-gray-800">
                {[
                  { date: "Oct 12, 2023", amount: "₦ 25,000", status: "Paid" },
                  { date: "Sep 12, 2023", amount: "₦ 25,000", status: "Paid" },
                  { date: "Aug 12, 2023", amount: "₦ 18,500", status: "Paid" },
                  { date: "Jul 12, 2023", amount: "₦ 18,500", status: "Paid" },
                ].map((inv, i) => (
                  <div key={i} className="p-5 flex items-center justify-between group hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                     <div className="flex flex-col">
                        <span className="text-sm font-bold text-text-main dark:text-white">{inv.date}</span>
                        <span className="text-[10px] text-text-secondary dark:text-gray-500 font-medium">{inv.amount} • {inv.status}</span>
                     </div>
                     <button className="size-9 rounded-lg bg-gray-100 dark:bg-gray-800 text-text-secondary dark:text-gray-400 flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                     </button>
                  </div>
                ))}
             </div>
             <button className="w-full py-4 text-xs font-bold text-primary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-t border-border-light dark:border-gray-800">
                View All Invoices
             </button>
           </div>

           {/* FAQ/Support Promo */}
           <div className="bg-primary rounded-2xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden group border border-white/10 transition-all hover:scale-[1.02]">
              <div className="absolute -right-10 -bottom-10 size-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
              <span className="material-symbols-outlined text-4xl mb-4 opacity-50">help_center</span>
              <h4 className="text-lg font-black mb-2">Billing Questions?</h4>
              <p className="text-white/80 text-xs mb-6 font-medium leading-relaxed">
                Check our knowledge base or chat with our finance support team for any billing issues.
              </p>
              <button className="w-full py-3 bg-white text-primary font-bold rounded-xl text-xs transition-transform transform active:scale-[0.98]">
                 Go to Help Center
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
