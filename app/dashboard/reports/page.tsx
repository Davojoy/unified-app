export default function ReportsPage() {
  return (
    <>
      {/* Header Sticky */}
      <header className="sticky top-0 z-20 w-full border-b border-neutral-light dark:border-white/5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-8 py-5">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-text-main dark:text-white">
                Financial Reports
              </h2>
              <p className="text-sm text-text-muted">
                Comprehensive overview of performance and tax obligations.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 rounded-lg border border-neutral-light bg-white px-4 py-2.5 text-sm font-bold text-text-main shadow-sm hover:bg-[#f9fafb] transition-all">
                <span className="material-symbols-outlined text-[20px]">
                  table_view
                </span>
                <span>Export to Excel</span>
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 hover:bg-primary-hover transition-all">
                <span className="material-symbols-outlined text-[20px]">
                  download
                </span>
                <span>Download PDF</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Tabs */}
            <div className="flex gap-1 rounded-lg bg-[#f0f4f4] dark:bg-white/5 p-1">
              <button className="rounded px-4 py-1.5 text-sm font-bold text-text-muted hover:text-primary transition-colors">
                Income Statement
              </button>
              <button className="rounded px-4 py-1.5 text-sm font-bold text-text-muted hover:text-primary transition-colors">
                Expense Report
              </button>
              <button className="rounded bg-white dark:bg-background-card shadow-sm px-4 py-1.5 text-sm font-bold text-primary">
                Tax Filing Report
              </button>
            </div>
            {/* Date Picker */}
            <div className="flex items-center gap-2 rounded-full border border-neutral-light bg-white dark:bg-background-card px-1 py-1 pr-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0f4f4] dark:bg-white/10 text-text-main dark:text-white">
                <span className="material-symbols-outlined text-[18px]">
                  calendar_today
                </span>
              </div>
              <span className="text-sm font-bold text-text-main dark:text-white">
                Jan 1, 2024 - Dec 31, 2024
              </span>
              <span className="material-symbols-outlined text-[18px] text-text-muted">
                expand_more
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-8 pt-6">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-6 pb-12">
          {/* KPI Bento Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 1: Main Metric */}
            <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5 group">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">
                    Total Tax Liability
                  </p>
                  <h3 className="mt-2 text-3xl font-black text-text-main dark:text-white tracking-tight">
                    ₦4,250,500
                    <span className="text-lg text-text-muted font-medium">
                      .00
                    </span>
                  </h3>
                </div>
                <div className="rounded-full bg-red-50 dark:bg-red-900/20 p-2 text-red-600 dark:text-red-400">
                  <span className="material-symbols-outlined text-xl">
                    trending_up
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded bg-red-100 dark:bg-red-900/30 px-2 py-0.5 text-xs font-bold text-red-700 dark:text-red-300">
                  +12%
                </span>
                <span className="text-xs text-text-muted">
                  vs last fiscal year
                </span>
              </div>
              {/* Subtle bottom gradient line */}
              <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-transparent"></div>
            </div>
            {/* Card 2: VAT */}
            <div className="rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">
                    VAT Payable
                  </p>
                  <h3 className="mt-2 text-3xl font-black text-text-main dark:text-white tracking-tight">
                    ₦850,200
                    <span className="text-lg text-text-muted font-medium">
                      .00
                    </span>
                  </h3>
                </div>
                <div className="rounded-full bg-[#f0f4f4] dark:bg-white/10 p-2 text-text-main dark:text-white">
                  <span className="material-symbols-outlined text-xl">
                    percent
                  </span>
                </div>
              </div>
              <div className="mt-4 w-full bg-[#f0f4f4] dark:bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
              <div className="mt-2 flex justify-between text-xs">
                <span className="text-text-muted">Collected: ₦1.2M</span>
                <span className="text-text-muted">Paid: ₦350k</span>
              </div>
            </div>
            {/* Card 3: Filing Status */}
            <div className="rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted">
                    Next Filing Deadline
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-text-main dark:text-white">
                    June 30, 2024
                  </h3>
                </div>
                <div className="rounded-full bg-amber-50 dark:bg-amber-900/20 p-2 text-amber-600 dark:text-amber-400">
                  <span className="material-symbols-outlined text-xl">
                    schedule
                  </span>
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  <span className="text-xs font-medium text-text-muted">
                    VAT Filed
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                  <span className="text-xs font-medium text-text-muted">
                    CIT Pending
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-text-main dark:text-white">
                  Effective Tax Rate Trends
                </h3>
                <p className="text-sm text-text-muted">
                  Monthly breakdown of taxable income vs tax liability
                </p>
              </div>
              <button className="flex items-center gap-1 rounded px-2 py-1 text-xs font-bold text-primary hover:bg-[#f0f4f4] transition-colors">
                <span>Filter View</span>
                <span className="material-symbols-outlined text-sm">
                  filter_list
                </span>
              </button>
            </div>
            {/* CSS-only Chart Placeholder */}
            <div className="relative h-64 w-full flex items-end justify-between gap-2 px-2 pt-8 pb-2">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between px-2 pt-8 pb-8 pointer-events-none">
                <div className="w-full border-t border-dashed border-neutral-light dark:border-white/10"></div>
                <div className="w-full border-t border-dashed border-neutral-light dark:border-white/10"></div>
                <div className="w-full border-t border-dashed border-neutral-light dark:border-white/10"></div>
                <div className="w-full border-t border-dashed border-neutral-light dark:border-white/10"></div>
                <div className="w-full border-t border-neutral-light dark:border-white/10"></div>
              </div>
              {/* Bars - Sample Design */}
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map(
                (month, index) => (
                  <div
                    key={month}
                    className="group relative flex w-full max-w-[40px] flex-col items-center gap-2 h-full justify-end"
                  >
                    <div
                      className="w-full rounded-t-sm bg-primary/20 hover:bg-primary/30 transition-all"
                      style={{ height: `${40 + index * 5}%` }}
                    ></div>
                    <div
                      className="absolute bottom-0 w-full rounded-t-sm bg-primary shadow-lg shadow-primary/20"
                      style={{ height: `${25 + index * 3}%` }}
                    ></div>
                    <span className="absolute -bottom-6 text-[10px] font-medium text-text-muted">
                      {month}
                    </span>
                  </div>
                )
              )}
            </div>
            <div className="mt-8 flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary/20"></div>
                <span className="text-xs font-medium text-text-muted">
                  Taxable Income
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
                <span className="text-xs font-medium text-text-muted">
                  Tax Liability
                </span>
              </div>
            </div>
          </div>

          {/* Detail Tables */}
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Left: VAT Schedule (More granular) */}
            <div className="flex-1 rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <span className="material-symbols-outlined text-[20px]">
                      percent
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-text-main dark:text-white">
                    VAT Schedule
                  </h3>
                </div>
                <span className="rounded bg-green-100 dark:bg-green-900/30 px-2 py-0.5 text-xs font-bold text-green-700 dark:text-green-300">
                  Up to date
                </span>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#f0f4f4] dark:border-white/5">
                  <tr>
                    <th className="py-3 font-medium text-text-muted">
                      Description
                    </th>
                    <th className="py-3 text-right font-medium text-text-muted">
                      Amount (₦)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f4f4] dark:divide-white/5">
                  <tr>
                    <td className="py-3 text-text-main dark:text-white">
                      Total Output VAT (Sales)
                    </td>
                    <td className="py-3 text-right font-medium tabular-nums text-text-main dark:text-white">
                      1,250,000.00
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 text-text-main dark:text-white">
                      Total Input VAT (Purchases)
                    </td>
                    <td className="py-3 text-right font-medium tabular-nums text-text-muted">
                      (399,800.00)
                    </td>
                  </tr>
                  <tr className="bg-[#f0f4f4]/50 dark:bg-white/5">
                    <td className="py-3 pl-2 font-bold text-primary">
                      Net VAT Payable
                    </td>
                    <td className="py-3 pr-2 text-right font-bold tabular-nums text-primary">
                      850,200.00
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="mt-4 flex justify-end">
                <button className="text-xs font-bold text-primary hover:underline">
                  View Detailed VAT Report
                </button>
              </div>
            </div>

            {/* Right: CIT Computation (Summary) */}
            <div className="flex-1 rounded-2xl bg-white dark:bg-background-card p-6 shadow-sm border border-neutral-light dark:border-white/5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                    <span className="material-symbols-outlined text-[20px]">
                      corporate_fare
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-text-main dark:text-white">
                    CIT Computation
                  </h3>
                </div>
                <span className="rounded bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                  Estimates
                </span>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#f0f4f4] dark:border-white/5">
                  <tr>
                    <th className="py-3 font-medium text-text-muted">
                      Description
                    </th>
                    <th className="py-3 text-right font-medium text-text-muted">
                      Amount (₦)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f4f4] dark:divide-white/5">
                  <tr>
                    <td className="py-3 text-text-main dark:text-white">
                      Net Profit per Accounts
                    </td>
                    <td className="py-3 text-right font-medium tabular-nums text-text-main dark:text-white">
                      12,500,000.00
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 text-text-main dark:text-white">
                      Non-Allowable Expenses (+)
                    </td>
                    <td className="py-3 text-right font-medium tabular-nums text-text-main dark:text-white">
                      450,000.00
                    </td>
                  </tr>
                  <tr className="bg-[#f0f4f4]/50 dark:bg-white/5">
                    <td className="py-3 pl-2 font-bold text-primary">
                      Est. CIT Payable (30%)
                    </td>
                    <td className="py-3 pr-2 text-right font-bold tabular-nums text-primary">
                      3,525,000.00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
