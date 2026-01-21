export default function AiAssistantPage() {
  return (
    <>
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 w-full border-b border-neutral-light dark:border-white/5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-8 rounded bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-sm">
            <span className="material-symbols-outlined text-[20px]">
              auto_awesome
            </span>
          </div>
          <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-tight">
            Proactive Tax Optimization
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-sm font-bold text-text-main dark:text-white hover:text-primary transition-colors">
            <span>Help</span>
            <span className="material-symbols-outlined text-[18px]">help</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-8">
          {/* Layout Grid: 8 Cols Main, 4 Cols Side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Content (8 Cols) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* Hero Stats Card */}
              <div className="bg-white dark:bg-background-card rounded-xl p-8 shadow-sm border border-neutral-light dark:border-white/5 relative overflow-hidden group">
                <div className="flex flex-col gap-6 relative z-10">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-text-muted mb-1">
                        <span className="material-symbols-outlined text-[18px]">
                          account_balance_wallet
                        </span>
                        <span className="text-sm font-medium uppercase tracking-wider">
                          Potential Recoverable Tax
                        </span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-bold text-text-main dark:text-white tracking-tight">
                        ₦1,250,500
                      </h2>
                      <p className="text-sm text-text-muted mt-2 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          check_circle
                        </span>
                        Based on 32 identified transaction patterns
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-medium text-text-main dark:text-white mb-1">
                        Optimization Progress
                      </p>
                      <p className="text-3xl font-bold text-primary">65%</p>
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="flex flex-col gap-2">
                    <div className="h-3 w-full bg-neutral-light dark:bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: "65%" }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-xs text-text-muted">
                      <span>₦0.00 recovered</span>
                      <span>Goal: ₦1.9M</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters & Sorting */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
                  Intelligent Recommendations
                  <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full font-bold">
                    12
                  </span>
                </h3>
                <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                  <button className="whitespace-nowrap px-4 py-2 rounded-full bg-text-main dark:bg-white text-white dark:text-text-main text-sm font-bold shadow-md transition-transform active:scale-95">
                    All Recommendations
                  </button>
                  <button className="whitespace-nowrap px-4 py-2 rounded-full bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 text-text-muted hover:text-text-main dark:hover:text-white text-sm font-medium transition-colors hover:bg-neutral-light">
                    High Impact
                  </button>
                </div>
              </div>

              {/* Recommendations List */}
              <div className="flex flex-col gap-4">
                {/* Card 1 */}
                <div className="bg-white dark:bg-background-card rounded-xl p-6 shadow-sm border border-neutral-light dark:border-white/5 flex flex-col md:flex-row gap-6 items-start md:items-center group hover:border-primary/30 transition-all duration-300">
                  <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[28px]">
                      cloud_sync
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-base font-bold text-text-main dark:text-white truncate">
                        Recurring Software Subscriptions
                      </h4>
                      <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase rounded tracking-wide">
                        CITA Valid
                      </span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Your AWS and Zoom payments are{" "}
                      <span className="font-bold text-text-main dark:text-white">
                        100% deductible
                      </span>{" "}
                      as business tools under Companies Income Tax Act.
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0 w-full md:w-auto">
                    <span className="text-xs text-text-muted font-medium">
                      Potential Saving
                    </span>
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3">
                      <span className="text-lg font-bold text-text-main dark:text-white">
                        ₦45,000
                      </span>
                      <button className="bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2 rounded shadow-md hover:shadow-primary/20 transition-all flex items-center gap-2 active:scale-95">
                        <span>Apply Deduction</span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
                {/* Card 2 */}
                <div className="bg-white dark:bg-background-card rounded-xl p-6 shadow-sm border border-neutral-light dark:border-white/5 flex flex-col md:flex-row gap-6 items-start md:items-center group hover:border-primary/30 transition-all duration-300">
                  <div className="size-12 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[28px]">
                      bolt
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-base font-bold text-text-main dark:text-white truncate">
                        Generator Fuel &amp; Maintenance
                      </h4>
                      <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase rounded tracking-wide">
                        High Impact
                      </span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Fuel costs for business power generation are valid
                      operating expenses.{" "}
                      <span className="italic">Requires logbook evidence.</span>
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0 w-full md:w-auto">
                    <span className="text-xs text-text-muted font-medium">
                      Potential Saving
                    </span>
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3">
                      <span className="text-lg font-bold text-text-main dark:text-white">
                        ₦120,000
                      </span>
                      <button className="bg-primary hover:bg-primary-hover text-white text-sm font-bold px-4 py-2 rounded shadow-md hover:shadow-primary/20 transition-all flex items-center gap-2 active:scale-95">
                        <span>Apply Deduction</span>
                        <span className="material-symbols-outlined text-[16px]">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Stats (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Health Score Card */}
              <div className="bg-white dark:bg-background-card rounded-xl p-6 shadow-sm border border-neutral-light dark:border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-text-main dark:text-white">
                    Deduction Health Score
                  </h3>
                  <div className="cursor-pointer text-text-muted hover:text-text-main transition-colors">
                    <span className="material-symbols-outlined text-[20px]">
                      info
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center relative py-4">
                  {/* CSS-only donut chart placeholder */}
                  <div
                    className="size-48 rounded-full flex items-center justify-center bg-neutral-light dark:bg-white/10 relative"
                    style={{
                      background:
                        "conic-gradient(#14b866 0% 72%, #f0f4f4 72% 100%)",
                    }}
                  >
                    {/* Inner circle to make it a donut */}
                    <div className="size-40 bg-white dark:bg-background-card rounded-full flex flex-col items-center justify-center z-10 shadow-inner">
                      <span className="text-4xl font-bold text-text-main dark:text-white tracking-tight">
                        72
                      </span>
                      <span className="text-xs font-medium text-text-muted uppercase tracking-wide mt-1">
                        Score / 100
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <p className="text-sm text-text-muted">
                      You are outperforming{" "}
                      <span className="font-bold text-primary">60%</span> of
                      similar businesses in Lagos.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-neutral-light dark:border-white/5">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                      trending_up
                    </span>
                    <div>
                      <p className="text-sm font-bold text-text-main dark:text-white">
                        Top 10% Trajectory
                      </p>
                      <p className="text-xs text-text-muted mt-1">
                        Keep applying recommendations to reach 'Tax Efficient'
                        status.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Mini Insight Card */}
              <div className="bg-gradient-to-br from-text-main to-neutral-800 rounded-xl p-6 shadow-lg text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-[120px]">
                    psychology
                  </span>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3 text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      lightbulb
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest">
                      AI Insight
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed mb-4 text-gray-200">
                    We detected a pattern of 4 international transactions. You
                    might be eligible for FX loss relief if documented
                    correctly.
                  </p>
                  <button className="text-xs font-bold text-white border-b border-white/30 hover:border-white pb-0.5 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
