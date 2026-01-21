export default function PayrollPage() {
  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-20 w-full border-b border-neutral-light dark:border-white/5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-8 py-6 flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-extrabold text-text-main dark:text-white tracking-tight">
              Payroll &amp; PAYE Calculator
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-primary uppercase tracking-wide">
              Live
            </span>
          </div>
          <p className="text-text-muted text-sm">
            Manage employee salaries and tax remittances for{" "}
            <span className="text-text-main dark:text-white font-medium">
              October 2023
            </span>
            .
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Date Picker */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-3 py-2 bg-neutral-light dark:bg-background-card border border-neutral-light dark:border-white/10 rounded text-sm font-medium text-text-main dark:text-white hover:bg-white dark:hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-[18px] text-text-muted">
                calendar_month
              </span>
              <span>Oct 2023</span>
              <span className="material-symbols-outlined text-[16px] text-text-muted">
                expand_more
              </span>
            </button>
          </div>
          {/* Secondary Action */}
          <button className="flex items-center gap-2 px-4 py-2 border border-primary/30 rounded text-primary text-sm font-bold hover:bg-primary/5 transition-colors">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            <span>Download Payslips</span>
          </button>
          {/* Primary Action */}
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover rounded text-white text-sm font-bold shadow-sm transition-colors">
            <span className="material-symbols-outlined text-[18px]">
              play_arrow
            </span>
            <span>Run Payroll</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
          {/* Stats Grid (Bento Box) */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stat 1 */}
            <div className="bg-neutral-light dark:bg-background-card border border-neutral-light dark:border-white/10 rounded p-6 flex flex-col justify-between min-h-[140px] hover:border-primary/20 transition-colors cursor-default group">
              <div className="flex justify-between items-start">
                <p className="text-text-muted text-sm font-medium">
                  Total Payroll Cost
                </p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-sm">
                  payments
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold text-text-main dark:text-white tracking-tight">
                  ₦4,500,000<span className="text-lg text-text-muted">.00</span>
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    trending_up
                  </span>
                  <p className="text-primary text-xs font-bold">
                    +1.2% vs last month
                  </p>
                </div>
              </div>
            </div>
            {/* Stat 2 */}
            <div className="bg-neutral-light dark:bg-background-card border border-neutral-light dark:border-white/10 rounded p-6 flex flex-col justify-between min-h-[140px] hover:border-primary/20 transition-colors cursor-default group">
              <div className="flex justify-between items-start">
                <p className="text-text-muted text-sm font-medium">
                  Total PAYE Tax Due
                </p>
                <span className="material-symbols-outlined text-orange-600 bg-orange-100 dark:bg-orange-900/20 p-1.5 rounded-sm">
                  account_balance
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold text-text-main dark:text-white tracking-tight">
                  ₦850,250<span className="text-lg text-text-muted">.00</span>
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px] text-text-muted">
                    event
                  </span>
                  <p className="text-text-muted text-xs font-medium">
                    Due on Nov 10
                  </p>
                </div>
              </div>
            </div>
            {/* Stat 3 */}
            <div className="bg-neutral-light dark:bg-background-card border border-neutral-light dark:border-white/10 rounded p-6 flex flex-col justify-between min-h-[140px] hover:border-primary/20 transition-colors cursor-default group">
              <div className="flex justify-between items-start">
                <p className="text-text-muted text-sm font-medium">
                  Net Salary Payout
                </p>
                <span className="material-symbols-outlined text-blue-600 bg-blue-100 dark:bg-blue-900/20 p-1.5 rounded-sm">
                  credit_card
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold text-text-main dark:text-white tracking-tight">
                  ₦3,649,750<span className="text-lg text-text-muted">.00</span>
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    check_circle
                  </span>
                  <p className="text-primary text-xs font-bold">
                    Ready for disbursement
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Data Table Section */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-text-main dark:text-white">
                Employee Breakdown
              </h3>
              <div className="flex gap-2">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-2.5 top-2 text-text-muted text-[18px]">
                    search
                  </span>
                  <input
                    className="pl-9 pr-4 py-1.5 bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 rounded text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64 placeholder:text-text-muted text-text-main dark:text-white"
                    placeholder="Search employees..."
                    type="text"
                  />
                </div>
                <button className="p-1.5 border border-neutral-light dark:border-white/10 rounded hover:bg-neutral-light dark:hover:bg-white/5 text-text-muted">
                  <span className="material-symbols-outlined text-[20px]">
                    filter_list
                  </span>
                </button>
              </div>
            </div>
            <div className="w-full border border-neutral-light dark:border-white/10 rounded bg-white dark:bg-background-card overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-light dark:bg-white/5 border-b border-neutral-light dark:border-white/10">
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted w-[250px]">
                        Employee
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        Basic Salary
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        Allowances
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        Pension (8%)
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        NHF (2.5%)
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        Taxable Income
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-right">
                        PAYE Tax
                      </th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-text-muted text-center w-[50px]">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-light dark:divide-white/10 text-sm">
                    {/* Row 1 (Active/Clicked Look) */}
                    <tr className="bg-primary/5 hover:bg-primary/10 transition-colors group cursor-pointer relative">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xs">
                            AJ
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-text-main dark:text-white">
                              Adeola Johnson
                            </span>
                            <span className="text-xs text-text-muted">
                              Software Engineer
                            </span>
                          </div>
                        </div>
                        {/* Active Indicator */}
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"></div>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-text-main dark:text-white">
                        ₦300,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦150,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦24,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦7,500
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-text-main dark:text-white">
                        ₦418,500
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">
                        ₦45,000
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-text-muted hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-[20px]">
                            chevron_right
                          </span>
                        </button>
                      </td>
                    </tr>
                    {/* Row 2 */}
                    <tr className="hover:bg-neutral-light dark:hover:bg-white/5 transition-colors group cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center text-purple-700 dark:text-purple-400 font-bold text-xs">
                            CO
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-text-main dark:text-white">
                              Chinedu Okafor
                            </span>
                            <span className="text-xs text-text-muted">
                              Product Manager
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-text-main dark:text-white">
                        ₦450,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦200,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦36,000
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted">
                        ₦11,250
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-text-main dark:text-white">
                        ₦602,750
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">
                        ₦85,500
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-text-muted hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
                          <span className="material-symbols-outlined text-[20px]">
                            chevron_right
                          </span>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-neutral-light dark:bg-white/5 px-6 py-3 border-t border-neutral-light dark:border-white/10 flex items-center justify-between text-xs text-text-muted">
                <p>Showing 2 of 24 employees</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 rounded disabled:opacity-50 text-text-main dark:text-white">
                    Previous
                  </button>
                  <button className="px-3 py-1 bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 rounded hover:border-primary hover:text-primary text-text-main dark:text-white">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
