export default function ExpensesPage() {
  return (
    <>
      {/* Header & Actions */}
      <header className="sticky top-0 z-20 w-full border-b border-neutral-light dark:border-white/5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-6 py-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 max-w-7xl mx-auto">
          <div className="flex flex-col gap-2">
            <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black tracking-tight leading-tight">
              Expense Analytics
            </h1>
            <p className="text-text-muted text-base font-medium">
              Detailed breakdown for October 2023
            </p>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            {/* Date Picker */}
            <div className="relative group">
              <select className="appearance-none bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 text-text-main dark:text-white font-semibold text-sm rounded-lg h-10 pl-4 pr-10 cursor-pointer focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm">
                <option value="oct-2023">October 2023</option>
                <option value="sep-2023">September 2023</option>
                <option value="aug-2023">August 2023</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-muted">
                <span className="material-symbols-outlined text-[18px]">
                  calendar_month
                </span>
              </div>
            </div>
            {/* Action Buttons */}
            <button className="h-10 px-5 rounded-lg border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card text-text-main dark:text-white text-sm font-bold hover:bg-neutral-light dark:hover:bg-white/5 transition-colors shadow-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              <span>Download Report</span>
            </button>
            <button className="h-10 px-5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Add Expense</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 md:py-12 flex flex-col gap-8">
        {/* Tier 1: Analytics Dashboard */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Donut Chart Card */}
          <div className="lg:col-span-12 bg-white dark:bg-background-card rounded-2xl p-8 shadow-sm border border-neutral-light dark:border-white/5">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
              {/* Chart Graphic */}
              <div className="relative size-64 md:size-72 shrink-0">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 100 100"
                >
                  {/* Background Circle */}
                  <circle
                    className="dark:stroke-white/5"
                    cx="50"
                    cy="50"
                    fill="none"
                    r="40"
                    stroke="#f0f4f4"
                    strokeWidth="12"
                  ></circle>
                  {/* Segment 1: Payroll (45%) */}
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="40"
                    stroke="#0c5f51"
                    strokeDasharray="113 251.3"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    strokeWidth="12"
                  ></circle>
                  {/* Segment 2: Rent (25%) */}
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="40"
                    stroke="#B4C9AF"
                    strokeDasharray="62.8 251.3"
                    strokeDashoffset="-113"
                    strokeLinecap="round"
                    strokeWidth="12"
                  ></circle>
                  {/* Segment 3: Utilities (20%) */}
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="40"
                    stroke="#69737A"
                    strokeDasharray="50.2 251.3"
                    strokeDashoffset="-175.8"
                    strokeLinecap="round"
                    strokeWidth="12"
                  ></circle>
                  {/* Segment 4: Marketing (10%) */}
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="40"
                    stroke="#FBBF24"
                    strokeDasharray="25.1 251.3"
                    strokeDashoffset="-226"
                    strokeLinecap="round"
                    strokeWidth="12"
                  ></circle>
                </svg>
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-text-muted text-xs font-bold uppercase tracking-wider mb-1">
                    Total Spent
                  </span>
                  <span className="text-text-main dark:text-white text-3xl font-black tracking-tight">
                    ₦2.8M
                  </span>
                </div>
              </div>
              {/* Chart Legend */}
              <div className="flex-1 w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {/* Legend Item 1 */}
                <div className="flex flex-col gap-1 p-3 rounded-xl hover:bg-neutral-light dark:hover:bg-white/5 transition-colors cursor-default group">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="size-3 rounded-full bg-primary ring-2 ring-primary/20"></div>
                    <span className="text-text-main dark:text-white font-bold text-sm">
                      Payroll
                    </span>
                    <span className="ml-auto text-primary text-xs font-extrabold bg-primary/10 px-2 py-0.5 rounded-full">
                      45%
                    </span>
                  </div>
                  <div className="pl-5">
                    <span className="text-2xl font-bold text-text-main dark:text-white block group-hover:scale-105 transition-transform origin-left">
                      ₦1,250,000
                    </span>
                    <span className="text-text-muted text-xs font-medium">
                      Salaries &amp; Contractors
                    </span>
                  </div>
                </div>
                {/* Legend Item 2 */}
                <div className="flex flex-col gap-1 p-3 rounded-xl hover:bg-neutral-light dark:hover:bg-white/5 transition-colors cursor-default group">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="size-3 rounded-full bg-[#B4C9AF] ring-2 ring-[#B4C9AF]/20"></div>
                    <span className="text-text-main dark:text-white font-bold text-sm">
                      Rent
                    </span>
                    <span className="ml-auto text-text-main dark:text-white text-xs font-extrabold bg-neutral-light dark:bg-white/10 px-2 py-0.5 rounded-full">
                      25%
                    </span>
                  </div>
                  <div className="pl-5">
                    <span className="text-2xl font-bold text-text-main dark:text-white block group-hover:scale-105 transition-transform origin-left">
                      ₦700,000
                    </span>
                    <span className="text-text-muted text-xs font-medium">
                      Office Space - Lekki
                    </span>
                  </div>
                </div>
                {/* Legend Item 3 */}
                <div className="flex flex-col gap-1 p-3 rounded-xl hover:bg-neutral-light dark:hover:bg-white/5 transition-colors cursor-default group">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="size-3 rounded-full bg-[#69737A] ring-2 ring-[#69737A]/20"></div>
                    <span className="text-text-main dark:text-white font-bold text-sm">
                      Utilities
                    </span>
                    <span className="ml-auto text-text-main dark:text-white text-xs font-extrabold bg-neutral-light dark:bg-white/10 px-2 py-0.5 rounded-full">
                      20%
                    </span>
                  </div>
                  <div className="pl-5">
                    <span className="text-2xl font-bold text-text-main dark:text-white block group-hover:scale-105 transition-transform origin-left">
                      ₦560,000
                    </span>
                    <span className="text-text-muted text-xs font-medium">
                      Power, Internet, Water
                    </span>
                  </div>
                </div>
                {/* Legend Item 4 */}
                <div className="flex flex-col gap-1 p-3 rounded-xl hover:bg-neutral-light dark:hover:bg-white/5 transition-colors cursor-default group">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="size-3 rounded-full bg-[#FBBF24] ring-2 ring-[#FBBF24]/20"></div>
                    <span className="text-text-main dark:text-white font-bold text-sm">
                      Marketing
                    </span>
                    <span className="ml-auto text-text-main dark:text-white text-xs font-extrabold bg-neutral-light dark:bg-white/10 px-2 py-0.5 rounded-full">
                      10%
                    </span>
                  </div>
                  <div className="pl-5">
                    <span className="text-2xl font-bold text-text-main dark:text-white block group-hover:scale-105 transition-transform origin-left">
                      ₦280,000
                    </span>
                    <span className="text-text-muted text-xs font-medium">
                      Ads &amp; Social Media
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tier 2: Transaction List */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-text-main dark:text-white text-lg font-bold">
              Highest Spend Vendors
            </h3>
            <a
              className="text-primary text-sm font-bold hover:underline"
              href="#"
            >
              View All Expenses
            </a>
          </div>
          <div className="bg-white dark:bg-background-card rounded-2xl shadow-sm border border-neutral-light dark:border-white/5 overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full whitespace-nowrap text-left">
                <thead className="bg-neutral-light dark:bg-white/5 border-b border-neutral-light dark:border-white/5">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider w-1/3">
                      Vendor
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-light dark:divide-white/5">
                  {/* Row 1 */}
                  <tr className="hover:bg-neutral-light dark:hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-[#B4C9AF]/20 flex items-center justify-center text-primary font-bold text-lg">
                          M
                        </div>
                        <div>
                          <p className="font-bold text-text-main dark:text-white">
                            MainOne Cables
                          </p>
                          <p className="text-xs text-text-muted">
                            #INV-2023-001
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-neutral-light text-text-muted dark:bg-neutral-700 dark:text-neutral-300">
                        <span className="material-symbols-outlined text-[14px]">
                          router
                        </span>
                        Utilities
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-text-main dark:text-white">
                        Oct 12, 2023
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-text-main dark:text-white">
                        - ₦450,000.00
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-text-muted hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">
                          more_vert
                        </span>
                      </button>
                    </td>
                  </tr>
                  {/* Row 2 */}
                  <tr className="hover:bg-neutral-light dark:hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                          L
                        </div>
                        <div>
                          <p className="font-bold text-text-main dark:text-white">
                            Landmark Towers
                          </p>
                          <p className="text-xs text-text-muted">Monthly Rent</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-[#B4C9AF]/20 text-primary dark:text-[#B4C9AF]">
                        <span className="material-symbols-outlined text-[14px]">
                          apartment
                        </span>
                        Rent
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-text-main dark:text-white">
                        Oct 01, 2023
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-text-main dark:text-white">
                        - ₦700,000.00
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-text-muted hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">
                          more_vert
                        </span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
