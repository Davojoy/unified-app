"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function FinancialSetupPage() {
  const router = useRouter();

  return (
    <div className="w-full max-w-2xl flex flex-col gap-10">
      {/* Header Content */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main dark:text-white tracking-tight">Let&apos;s get your books in order.</h1>
        <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed max-w-xl mx-auto">
          Connect your bank account to automate expense tracking, or upload a statement to start manually.
        </p>
      </div>

      {/* Options Grid */}
      <div className="flex flex-col gap-5">
        {/* Option 1: Connect Bank */}
        <div 
           onClick={() => router.push("/dashboard")}
           className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-primary/30 cursor-pointer"
        >
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary">
              Recommended
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0 size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl">account_balance</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-2 group-hover:text-primary transition-colors">Connect Bank Account</h3>
              <p className="text-text-secondary dark:text-gray-400 text-sm mb-6 leading-relaxed">
                Automatically sync transactions from your Nigerian bank accounts. We support major banks securely.
              </p>
              
              {/* Bank Logos */}
              <div className="flex flex-wrap items-center gap-4 mb-8 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-500">
                {['GTBank', 'Zenith', 'Access', 'Kuda'].map(bank => (
                  <div key={bank} className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-gray-700">
                     <div className={`size-4 rounded-sm ${bank === 'GTBank' ? 'bg-[#e03c31]' : bank === 'Zenith' ? 'bg-[#c3002f]' : bank === 'Access' ? 'bg-[#f68d2e]' : 'bg-[#40196d]'}`}></div>
                     <span className="text-[10px] font-bold text-text-main dark:text-white uppercase">{bank}</span>
                  </div>
                ))}
                <span className="text-[10px] font-bold text-text-secondary">+12 others</span>
              </div>

              <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-bold rounded-lg shadow-lg shadow-primary/20 text-white bg-primary hover:bg-primary/90 transition-all">
                <span className="material-symbols-outlined text-lg mr-2">link</span>
                Connect Securely
              </button>
            </div>
          </div>
        </div>

        {/* Option 2: Upload Statement */}
        <div 
          onClick={() => router.push("/dashboard/bank-upload")}
          className="group bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/5 border border-gray-100 dark:border-gray-800 hover:border-primary/20 transition-all duration-300 cursor-pointer"
        >
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0 size-14 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-text-main dark:text-white group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-3xl">upload_file</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-2 group-hover:text-primary transition-colors">Upload Bank Statement</h3>
              <p className="text-text-secondary dark:text-gray-400 text-sm mb-6 leading-relaxed">
                Manually import PDF or CSV files from your bank. Good for historical data or one-off reports.
              </p>
              <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-border-light dark:border-gray-700 text-sm font-bold rounded-lg text-text-main dark:text-white bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                <span className="material-symbols-outlined text-lg mr-2">folder_open</span>
                Select Files
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="text-center flex flex-col items-center gap-4">
        <button 
           onClick={() => router.push("/dashboard")}
           className="text-sm font-bold text-text-secondary hover:text-primary dark:hover:text-white transition-colors"
        >
          I&apos;ll do this later, take me to Dashboard
        </button>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-text-secondary/60 dark:text-gray-500 uppercase tracking-widest bg-gray-50 dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          <span>PCIDSS Compliant • Bank-Grade Security</span>
        </div>
      </div>
    </div>
  );
}
