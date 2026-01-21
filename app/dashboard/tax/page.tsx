export default function TaxFilingPage() {
  return (
    <div className="flex-1 w-full flex justify-center py-10 px-4 md:px-10 lg:px-40 overflow-hidden">
      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Workspace */}
        <main className="lg:col-span-8 flex flex-col gap-8">
          {/* Stepper Navigation */}
          <nav className="flex items-center gap-3 text-sm font-medium select-none overflow-x-auto">
            <span className="text-primary flex items-center gap-2 whitespace-nowrap">
              <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold">
                1
              </span>
              Review
            </span>
            <span className="material-symbols-outlined text-gray-300 text-lg">
              chevron_right
            </span>
            <span className="text-text-muted flex items-center gap-2 whitespace-nowrap">
              <span className="border border-neutral-light dark:border-neutral-700 w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                2
              </span>
              Payment Details
            </span>
            <span className="material-symbols-outlined text-gray-300 text-lg">
              chevron_right
            </span>
            <span className="text-text-muted flex items-center gap-2 whitespace-nowrap">
              <span className="border border-neutral-light dark:border-neutral-700 w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                3
              </span>
              Submission
            </span>
          </nav>
          {/* Page Header */}
          <div className="flex flex-col gap-2">
            <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
              Tax Filing: June 2024
            </h1>
            <p className="text-text-muted text-base font-normal">
              Review your calculated liabilities before proceeding to the payment
              gateway.
            </p>
          </div>
          {/* Info Banner */}
          <div className="bg-primary/5 dark:bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg flex gap-4 items-start">
            <span className="material-symbols-outlined text-primary">
              notifications_active
            </span>
            <div className="flex flex-col">
              <p className="text-text-main dark:text-white text-sm font-bold">
                Filing Deadline Approaching
              </p>
              <p className="text-text-main/70 dark:text-neutral-300 text-sm mt-1">
                VAT filing is due by June 21st. Complete your submission today
                to avoid late penalties.
              </p>
            </div>
          </div>
          {/* Modular Card System */}
          <div className="flex flex-col gap-6">
            {/* VAT Card */}
            <div className="bg-white dark:bg-background-card rounded-xl border border-neutral-light dark:border-neutral-700 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none transition-all duration-300 group">
              <div className="p-6 border-b border-neutral-light dark:border-neutral-800 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      receipt_long
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-text-main dark:text-white">
                    Value Added Tax (VAT)
                  </h3>
                </div>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full uppercase tracking-wider">
                  Ready
                </span>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
                    Sales (Output VAT)
                  </span>
                  <span className="text-2xl font-bold text-text-main dark:text-white">
                    ₦1,200,000
                  </span>
                  <span className="text-xs text-text-muted">
                    From 142 transactions
                  </span>
                </div>
                <div className="flex flex-col gap-1 md:border-l border-neutral-light dark:border-neutral-700 md:pl-8">
                  <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
                    Expenses (Input VAT)
                  </span>
                  <span className="text-2xl font-bold text-text-muted dark:text-neutral-400">
                    - ₦400,000
                  </span>
                  <span className="text-xs text-text-muted">
                    From 45 deductible expenses
                  </span>
                </div>
              </div>
              <div className="bg-neutral-light/30 dark:bg-[#252525] p-4 px-6 rounded-b-xl flex items-center justify-between">
                <button className="text-sm font-bold text-primary hover:text-primary-hover flex items-center gap-1 group/link">
                  View breakdown
                  <span className="material-symbols-outlined text-base transition-transform group-hover/link:translate-x-1">
                    arrow_forward
                  </span>
                </button>
                <div className="text-right">
                  <span className="text-xs font-medium text-text-muted block">
                    Net Payable
                  </span>
                  <span className="text-lg font-bold text-primary">
                    ₦800,000.00
                  </span>
                </div>
              </div>
            </div>
            {/* WHT Card */}
            <div className="bg-white dark:bg-background-card rounded-xl border border-neutral-light dark:border-neutral-700 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none transition-all duration-300">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      content_cut
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-main dark:text-white">
                      Withholding Tax (WHT)
                    </h3>
                    <p className="text-sm text-text-muted mt-1">
                      Pending remittance from 5 credit notes issued this month.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end pl-14 md:pl-0">
                  <span className="text-xs font-medium text-text-muted block">
                    Total WHT
                  </span>
                  <span className="text-xl font-bold text-text-main dark:text-white">
                    ₦25,000.00
                  </span>
                </div>
              </div>
            </div>
            {/* CIT Card */}
            <div className="bg-white dark:bg-background-card rounded-xl border border-neutral-light dark:border-neutral-700 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none transition-all duration-300">
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">domain</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-main dark:text-white">
                      Company Income Tax (CIT)
                    </h3>
                    <p className="text-sm text-text-muted mt-1">
                      Estimated based on monthly profit of ₦5,000,000.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end pl-14 md:pl-0">
                  <span className="text-xs font-medium text-text-muted block">
                    Est. Liability
                  </span>
                  <span className="text-xl font-bold text-text-main dark:text-white">
                    ₦1,500,000.00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
        {/* Right Column: Sticky Sidebar */}
        <aside className="lg:col-span-4 relative">
          <div className="sticky top-28 flex flex-col gap-6">
            {/* Summary Widget */}
            <div className="bg-white dark:bg-background-card rounded-xl p-6 border border-neutral-light dark:border-neutral-700 shadow-xl shadow-gray-200/40 dark:shadow-black/20">
              <div className="mb-6">
                <p className="text-sm font-medium text-text-muted mb-2">
                  Total Due
                </p>
                <h2 className="text-4xl font-black text-text-main dark:text-white tracking-tight">
                  ₦2,325,000
                </h2>
                <p className="text-xs text-primary font-medium mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    calendar_today
                  </span>
                  Due Date: June 21, 2024
                </p>
              </div>
              <div className="border-t border-dashed border-neutral-light dark:border-neutral-700 my-4"></div>
              <ul className="space-y-3 mb-8">
                <li className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">VAT (Net)</span>
                  <span className="font-bold text-text-main dark:text-white">
                    ₦800,000
                  </span>
                </li>
                <li className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">WHT</span>
                  <span className="font-bold text-text-main dark:text-white">
                    ₦25,000
                  </span>
                </li>
                <li className="flex justify-between items-center text-sm">
                  <span className="text-text-muted">CIT (Estimated)</span>
                  <span className="font-bold text-text-main dark:text-white">
                    ₦1,500,000
                  </span>
                </li>
              </ul>
              <button className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-lg py-4 rounded-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-2 group">
                Proceed to Payment
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-text-muted">
                <span className="material-symbols-outlined text-[16px]">
                  lock
                </span>
                <span className="font-medium">
                  Secure Calculation &amp; Encryption
                </span>
              </div>
            </div>
            {/* Help Widget */}
            <div className="bg-neutral-light/50 dark:bg-neutral-800/50 rounded-lg p-4 border border-neutral-light dark:border-neutral-700 flex items-center gap-3">
              <div className="bg-white dark:bg-neutral-700 p-2 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-text-muted text-sm">
                  support_agent
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-text-main dark:text-white">
                  Need help with these figures?
                </p>
                <button className="text-xs text-primary font-medium hover:underline">
                  Chat with a tax expert
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
