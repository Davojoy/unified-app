"use client";

import React from "react";

export default function NewsHubPage() {
  return (
    <div className="flex flex-col gap-10">
      {/* Page Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-border-light dark:border-gray-800">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest border border-primary/20">Premium Feed</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-text-main dark:text-white tracking-tight">Tax & Business News Hub</h1>
          <p className="text-text-secondary dark:text-gray-400 text-lg leading-relaxed">
            Stay ahead of regulatory changes from FIRS, LIRS, and the Ministry of Finance.
          </p>
        </div>
        <div className="w-full md:w-80">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary dark:text-gray-500 group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder="Search news, circulars..."
              className="w-full h-12 pl-12 pr-4 bg-white dark:bg-gray-900 border border-border-light dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* News Feed */}
        <div className="lg:col-span-8 space-y-8">
          <NewsArticle 
            category="FIRS Update"
            date="Today"
            title="FIRS Extends Filing Deadline for Companies Income Tax"
            excerpt="The Federal Inland Revenue Service has announced a 2-week extension for all CIT filings due to technical upgrades on the TaxPro Max portal."
            readTime="3 min read"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuCZTwOGnWbWGHxFJQTrBwmuxWVVFXsE8YX98ton6T5U16qdoJA-fZ6MMoY_HLI-w9wyreohVfqt8tuqja29ko0X0cSm4eGao_QEvjmjyPnmy4oQBFNexs1iVWN_fhFE7J9rpM21hn8_F5UhlSpk5XZcHkqZbHGkKzYn0rBYNTH3rX6IizADe55iywSWn0az-UyshTFyuk0RoHwhMz0vPztRPGoiNkm51cysRzPEBZBtOHAmYudotKBL0F_24rBWvG5lUuWmrRpgfQA3"
          />
          <NewsArticle 
            category="Finance Act"
            categoryColor="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/30"
            date="Oct 10, 2024"
            title="Understanding the New Finance Act 2024: Implications for SMEs"
            excerpt="Key changes in the Finance Act aimed at small businesses, including revised VAT exemptions and new incentives for digital services."
            readTime="8 min read"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuB92mLpVLhS5onHqXmRMCiCmJd9d232vEmnpTDQiI-_Awd2QvN88aCULxCppp8Udqd-jJzxpZlmIZgKj2581_AFkT9mxz9RKCPCusiBb0HRL5vcOKsvbid78hWzf6TepCH4jrW8C4JnjbtFu5TQ47k8fTjzXOLVaQVlKSzpqNbspVZrkaqkGjJjmnKjpXC0P47ovVyUzYzybP-iynIe5cNSM5kAuFkm0k7HqC5k_0XWpGnr7iW2MpxiiHFhhhbMsJAGRBckNwBnBGtL"
          />
          <NewsArticle 
            category="LIRS Notice"
            categoryColor="bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30"
            date="Oct 08, 2024"
            title="LIRS Issues Public Notice on PAYE Remittance Automation"
            excerpt="Lagos State Internal Revenue Service moves to fully automated PAYE remittance. Here is what employers need to know to avoid penalties."
            readTime="4 min read"
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuBR1us3-naDtQrLLNb6_NIbgzLmGOdrJWvyQhK1TmqlvFdUOYN-xmPZKp7m_gdUffAv4c6cLqSO0O35ZmyQ0pHeH1gPynXymt0xn-NgOH4h5JzSmw-qdlvFPS_Cl9et6xEg8C-6082SSrzhvmWQuHuPno7e2bkIvFmx1hPp48gVB62RlrtQCNX2ga54COyeZSUICjLRG22c1c6KJgKLbjh4k56grFWpCbul0YE6nFGAAgGBZNlbg93Ty5Rc_sQXERASfamunkkWVvKP"
          />
        </div>

        {/* Sidebar Widgets */}
        <aside className="lg:col-span-4 space-y-8 sticky top-8">
           {/* Compact Calendar */}
           <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 p-6 shadow-xl shadow-black/5">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-text-main dark:text-white">Tax Dates</h4>
                <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">OCT 2024</span>
              </div>
              <div className="grid grid-cols-7 text-center text-[10px] font-black text-text-secondary mb-3">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-text-main dark:text-gray-400">
                {Array.from({length: 31}).map((_, i) => {
                    const day = i + 1;
                    const isToday = day === 21;
                    const isMarked = day === 10 || day === 30;
                    return (
                        <div key={i} className={`h-8 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${isToday ? 'bg-primary text-white shadow-lg shadow-primary/20' : isMarked ? 'border border-primary/50 text-primary' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                            {day}
                        </div>
                    );
                })}
              </div>
           </div>

           {/* Trending Topics */}
           <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 p-6 shadow-xl shadow-black/5">
              <h4 className="text-xs font-black uppercase tracking-widest text-text-main dark:text-white mb-4">Trending</h4>
              <div className="flex flex-wrap gap-2">
                 {["#FinanceAct2024", "#VAT", "#SME_Relief", "#TaxProMax", "#FIRS"].map(tag => (
                    <button key={tag} className="px-3 py-1.5 bg-gray-50 dark:bg-gray-800 hover:bg-primary/10 hover:text-primary text-text-secondary dark:text-gray-400 text-[10px] font-bold rounded-lg transition-colors border border-border-light dark:border-gray-700">
                      {tag}
                    </button>
                 ))}
              </div>
           </div>

           {/* Quick Official Links */}
           <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 p-6 shadow-xl shadow-black/5">
              <h4 className="text-xs font-black uppercase tracking-widest text-text-main dark:text-white mb-2">Official Links</h4>
              <div className="divide-y divide-border-light dark:divide-gray-800">
                 <OfficialLink label="Download FIRS Circular" icon="download" />
                 <OfficialLink label="LIRS e-Tax Portal" icon="open_in_new" />
                 <OfficialLink label="Joint Tax Board" icon="open_in_new" />
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
}

function NewsArticle({ category, categoryColor, date, title, excerpt, readTime, img }: any) {
  return (
    <article className="group flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer">
      <div className="w-full md:w-64 h-48 md:h-auto shrink-0 relative overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
      <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest border ${categoryColor || 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30'}`}>
                {category}
             </span>
             <span className="text-text-secondary dark:text-gray-500 text-[10px] font-bold tracking-widest uppercase">{date}</span>
          </div>
          <h3 className="text-2xl font-extrabold text-text-main dark:text-white leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-text-secondary dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        </div>
        <div className="mt-8 pt-6 border-t border-border-light dark:border-gray-800 flex items-center justify-between">
          <span className="text-[10px] font-bold text-text-secondary dark:text-gray-500 tracking-widest uppercase">{readTime}</span>
          <span className="text-primary font-black text-xs flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-widest">
            Read Full <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function OfficialLink({ label, icon }: any) {
  return (
    <a href="#" className="flex items-center justify-between py-4 group">
      <span className="text-xs font-bold text-text-secondary dark:text-gray-400 group-hover:text-primary transition-colors">{label}</span>
      <span className="material-symbols-outlined text-text-secondary group-hover:text-primary text-[18px] transition-all">{icon}</span>
    </a>
  );
}
