"use client";

import React from "react";

export default function ReferralsPage() {
  const referralLink = "bookkeep.ng/ref/lagos-ventures-77";

  return (
    <div className="flex flex-col items-center py-12 pb-24">
      {/* Hero Section */}
      <section className="w-full max-w-3xl flex flex-col items-center text-center space-y-8 mb-16 px-4">
        <div className="relative size-32 bg-primary/5 rounded-full flex items-center justify-center animate-in fade-in zoom-in duration-500">
           <span className="material-symbols-outlined text-6xl text-primary -rotate-12">spa</span>
           <div className="absolute -top-2 -right-2 size-8 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-sm text-amber-600">star</span>
           </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-main dark:text-white leading-tight">
             Grow Together.
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
             Good business is better with friends. Refer a fellow business owner and you both get <span className="font-bold text-primary">20% off your subscription</span> for 6 months.
          </p>
        </div>

        {/* Link Box */}
        <div className="w-full max-w-lg bg-white dark:bg-gray-900 p-2 rounded-2xl shadow-xl shadow-black/5 border border-border-light dark:border-gray-800 flex flex-col sm:flex-row items-center gap-2">
           <div className="flex-1 flex items-center w-full bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3 border border-transparent focus-within:border-primary/50 transition-all">
              <span className="material-symbols-outlined text-primary text-[20px] mr-3">link</span>
              <input 
                readOnly 
                value={referralLink} 
                className="bg-transparent border-none p-0 w-full text-sm font-bold text-text-main dark:text-white focus:ring-0 truncate font-mono"
              />
           </div>
           <button className="w-full sm:w-auto px-6 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm tracking-widest uppercase shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all">
              Copy
              <span className="material-symbols-outlined text-[18px]">content_copy</span>
           </button>
        </div>

        {/* Share Buttons */}
        <div className="flex flex-wrap justify-center gap-4 w-full">
           <button className="flex-1 min-w-[160px] py-3.5 px-6 bg-[#25D366]/5 hover:bg-[#25D366]/10 text-[#128C7E] dark:text-[#25D366] rounded-xl font-bold text-xs uppercase tracking-widest transition-all border border-[#25D366]/10 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">chat</span>
              WhatsApp
           </button>
           <button className="flex-1 min-w-[160px] py-3.5 px-6 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-750 text-text-main dark:text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]">mail</span>
              Email
           </button>
        </div>
      </section>

      {/* History Section */}
      <section className="w-full max-w-5xl px-4 space-y-6">
        <div className="flex items-center justify-between px-2">
           <h3 className="text-2xl font-black text-text-main dark:text-white tracking-tight">Referral History</h3>
           <div className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-widest rounded-full border border-emerald-100 dark:border-emerald-900/20">
             1 Successful Referral
           </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
           <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                   <tr className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-border-light dark:border-gray-800">
                      <th className="py-4 px-8 text-[10px] font-black text-text-secondary dark:text-gray-500 uppercase tracking-widest">Invitee Name</th>
                      <th className="py-4 px-8 text-[10px] font-black text-text-secondary dark:text-gray-500 uppercase tracking-widest">Date Invited</th>
                      <th className="py-4 px-8 text-[10px] font-black text-text-secondary dark:text-gray-500 uppercase tracking-widest">Status</th>
                      <th className="py-4 px-8 text-[10px] font-black text-text-secondary dark:text-gray-500 uppercase tracking-widest text-right">Reward</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-gray-800 text-sm">
                   <ReferralRow 
                    name="Tunde's Bakery" 
                    email="tunde@bakery.ng" 
                    date="Oct 12, 2023" 
                    status="Joined" 
                    reward="20% Active" 
                    expiry="Expires Apr 12, 2024"
                    initials="TB"
                    color="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                   />
                   <ReferralRow 
                    name="Lagos Logistics" 
                    email="info@lagoslogistics.com" 
                    date="Oct 14, 2023" 
                    status="Pending" 
                    initials="LL"
                    color="bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-500"
                   />
                   <ReferralRow 
                    name="Adebayo & Associates" 
                    email="law@adebayo.ng" 
                    date="Nov 01, 2023" 
                    status="Pending" 
                    initials="AA"
                    color="bg-gray-100 dark:bg-gray-800 text-gray-500"
                   />
                </tbody>
             </table>
           </div>
           <div className="p-4 bg-gray-50 dark:bg-gray-800/30 border-t border-border-light dark:border-gray-800 text-center">
              <p className="text-xs text-text-secondary dark:text-gray-500 font-bold tracking-wide">Invite more friends to unlock combined savings up to 50%!</p>
           </div>
        </div>
      </section>
    </div>
  );
}

function ReferralRow({ name, email, date, status, reward, expiry, initials, color }: any) {
  const isJoined = status === 'Joined';
  return (
    <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
      <td className="py-6 px-8">
         <div className="flex items-center gap-3">
            <div className={`size-10 rounded-full flex items-center justify-center font-bold text-xs ${color}`}>
               {initials}
            </div>
            <div>
               <p className="font-bold text-text-main dark:text-white uppercase tracking-tight">{name}</p>
               <p className="text-[10px] text-text-secondary dark:text-gray-500 font-bold">{email}</p>
            </div>
         </div>
      </td>
      <td className="py-6 px-8 text-xs font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">{date}</td>
      <td className="py-6 px-8">
         <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isJoined ? 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 border border-emerald-100 dark:border-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/10 text-amber-600 border border-amber-100 dark:border-amber-900/20'}`}>
            <span className={`size-1.5 rounded-full ${isJoined ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            {status}
         </div>
      </td>
      <td className="py-6 px-8 text-right">
         {reward ? (
           <>
             <p className="text-xs font-black text-primary uppercase tracking-widest">{reward}</p>
             <p className="text-[10px] text-text-secondary dark:text-gray-500 font-bold">{expiry}</p>
           </>
         ) : (
           <span className="text-text-secondary dark:text-gray-700">—</span>
         )}
      </td>
    </tr>
  );
}
