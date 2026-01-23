"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BusinessDetailsPage() {
  const router = useRouter();

  return (
    <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-xl shadow-black/5 border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-300">
      {/* Decorative top bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/60"></div>
      
      <div className="p-8 sm:p-10 flex flex-col gap-6">
        {/* Heading */}
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main dark:text-white tracking-tight">Business Details</h1>
          <p className="text-text-secondary dark:text-gray-400 text-sm leading-relaxed">
            Tell us about your company structure to configure your tax dashboard correctly.
          </p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-5 mt-2" onSubmit={(e) => { e.preventDefault(); router.push("/onboarding/financial"); }}>
          {/* Company Name (Added for completeness) */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-text-main dark:text-gray-200" htmlFor="company_name">
              Registered Company Name
            </label>
            <input 
              id="company_name"
              className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-text-main dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm placeholder:text-gray-400 outline-none" 
              placeholder="e.g. Lagos Tech Ventures Ltd" 
              type="text" 
            />
          </div>

          {/* Company Type */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-text-main dark:text-gray-200" htmlFor="company_type">
              Legal Entity Type
            </label>
            <div className="relative">
              <select 
                id="company_type"
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-text-main dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm appearance-none outline-none"
              >
                <option disabled selected value="">Select legal entity...</option>
                <option value="sole_proprietorship">Sole Proprietorship</option>
                <option value="limited_liability">Limited Liability Company (LLC)</option>
                <option value="partnership">Partnership</option>
                <option value="ngo">Non-Governmental Organization (NGO)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </div>
          </div>

          {/* TIN */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-semibold text-text-main dark:text-gray-200" htmlFor="tin">
                Tax Identification Number (TIN)
              </label>
              <div className="group relative flex items-center cursor-help">
                <span className="material-symbols-outlined text-gray-400 text-[16px] hover:text-primary transition-colors">info</span>
                <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-gray-900 text-white text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  Your 8-10 digit number from FIRS.
                </div>
              </div>
            </div>
            <div className="relative">
              <input 
                id="tin"
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-text-main dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm placeholder:text-gray-400 outline-none tabular-nums" 
                placeholder="e.g., 12345678-0001" 
                type="text" 
              />
            </div>
          </div>

          {/* Annual Turnover */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-text-main dark:text-gray-200" htmlFor="turnover">
              Estimated Annual Turnover
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center bg-gray-100 dark:bg-gray-700 border-r border-gray-200 dark:border-gray-600 rounded-l-lg text-gray-500 font-bold">
                ₦
              </div>
              <input 
                id="turnover"
                className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-text-main dark:text-white h-12 pl-14 pr-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm placeholder:text-gray-400 outline-none font-bold" 
                placeholder="0.00" 
                type="text" 
              />
            </div>
            <p className="text-[10px] text-text-secondary dark:text-gray-500 mt-1 italic">
              * This helps us categorize your VAT filing requirements.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-center gap-4 mt-6">
            <button 
               type="button"
               onClick={() => router.back()}
               className="w-full sm:w-1/3 py-3 rounded-lg text-sm font-bold text-gray-500 hover:text-text-main dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              Back
            </button>
            <button 
              type="submit"
              className="w-full sm:w-2/3 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group"
            >
              <span>Continue to Setup</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
