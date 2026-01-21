export default function HelpPage() {
  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Left Column: Main Content (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Hero Section */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <span className="text-primary text-sm font-bold tracking-wide uppercase">
                Support Center
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-text-main dark:text-white leading-tight">
                Hello, how can we help?
              </h1>
              <p className="text-lg text-text-muted font-medium max-w-2xl">
                Find answers, Nigerian tax guides, and expert support for your
                business finances.
              </p>
            </div>
            {/* Search Bar */}
            <div className="relative group w-full max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-primary text-[24px]">
                  search
                </span>
              </div>
              <input
                className="block w-full pl-12 pr-4 py-4 bg-white dark:bg-background-card border-2 border-neutral-light dark:border-white/10 rounded-xl text-text-main dark:text-white placeholder:text-text-muted/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm text-base font-medium"
                placeholder="Search for articles, guides, or troubleshooting..."
                type="text"
              />
              <div className="absolute inset-y-0 right-3 flex items-center">
                <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-text-muted bg-neutral-light dark:bg-white/5 rounded-md border border-gray-200 dark:border-white/10">
                  ⌘ K
                </kbd>
              </div>
            </div>
          </div>

          {/* Bento Grid Categories */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-text-main dark:text-white border-b border-neutral-light dark:border-white/10 pb-3">
              Browse Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Category 1 */}
              <a
                className="group flex flex-col p-6 rounded-2xl border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300"
                href="#"
              >
                <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined filled">
                    rocket_launch
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">
                  Getting Started
                </h3>
                <p className="text-sm text-text-muted mb-4 flex-1">
                  Account setup, TIN verification, and initial data import
                  guides.
                </p>
                <span className="text-sm font-bold text-primary flex items-center gap-1">
                  View 8 articles
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </span>
              </a>
              {/* Category 2 */}
              <a
                className="group flex flex-col p-6 rounded-2xl border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300"
                href="#"
              >
                <div className="size-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined filled">
                    account_balance
                  </span>
                </div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">
                  Bank Statements
                </h3>
                <p className="text-sm text-text-muted mb-4 flex-1">
                  Uploading PDFs, reconciling transactions, and error handling.
                </p>
                <span className="text-sm font-bold text-primary flex items-center gap-1">
                  View 12 articles
                  <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Nigerian Tax Guides Section */}
          <div className="flex flex-col gap-6 mt-4">
            <div className="flex items-center justify-between border-b border-neutral-light dark:border-white/10 pb-3">
              <h2 className="text-2xl font-bold text-text-main dark:text-white">
                Nigerian Tax Guides
              </h2>
              <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                Premium Resources
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {/* Guide Card 1 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-xl border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="size-14 min-w-[3.5rem] rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">
                    assured_workload
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">
                    CIT Basics
                  </h3>
                  <p className="text-text-muted text-sm mt-1">
                    Understanding Company Income Tax rates, deadlines, and
                    exemptions in Nigeria.
                  </p>
                </div>
                <div className="hidden sm:block">
                  <span className="material-symbols-outlined text-gray-300 dark:text-neutral-600 group-hover:text-primary">
                    chevron_right
                  </span>
                </div>
              </div>
              {/* Guide Card 2 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-xl border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="size-14 min-w-[3.5rem] rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">
                    percent
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">
                    VAT Compliance
                  </h3>
                  <p className="text-text-muted text-sm mt-1">
                    How to file Value Added Tax correctly, understanding inputs
                    vs outputs.
                  </p>
                </div>
                <div className="hidden sm:block">
                  <span className="material-symbols-outlined text-gray-300 dark:text-neutral-600 group-hover:text-primary">
                    chevron_right
                  </span>
                </div>
              </div>
              {/* Guide Card 3 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-xl border border-neutral-light dark:border-white/10 bg-white dark:bg-background-card hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="size-14 min-w-[3.5rem] rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-[28px]">
                    folder_open
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">
                    WHT Filing
                  </h3>
                  <p className="text-text-muted text-sm mt-1">
                    Managing Withholding Tax credits, remittances, and credit
                    notes.
                  </p>
                </div>
                <div className="hidden sm:block">
                  <span className="material-symbols-outlined text-gray-300 dark:text-neutral-600 group-hover:text-primary">
                    chevron_right
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Contact Support Panel */}
          <div className="sticky top-24 flex flex-col gap-6">
            <div className="bg-neutral-light dark:bg-background-card rounded-2xl p-6 border border-neutral-light dark:border-white/10 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex size-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full size-3 bg-primary"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Support is Online
                </span>
              </div>
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">
                Still need help?
              </h3>
              <p className="text-sm text-text-muted mb-6 leading-relaxed">
                Our Nigerian tax experts are available Mon-Fri, 9am - 5pm WAT.
              </p>
              <div className="flex flex-col gap-3">
                <button className="flex items-center justify-center gap-2 w-full h-12 bg-primary hover:bg-primary-hover text-white rounded-lg font-bold transition-colors shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-[20px]">
                    chat_bubble
                  </span>
                  Start Live Chat
                </button>
                <button className="flex items-center justify-center gap-2 w-full h-12 bg-transparent border border-gray-200 dark:border-white/10 hover:border-primary hover:text-primary dark:hover:text-primary text-text-main dark:text-white rounded-lg font-bold transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    mail
                  </span>
                  Send an Email
                </button>
              </div>
            </div>
            {/* Quick Links/FAQ */}
            <div className="p-6">
              <h4 className="text-sm font-bold text-text-main dark:text-white uppercase tracking-wide mb-4">
                Popular Topics
              </h4>
              <ul className="space-y-3">
                <li>
                  <a className="flex items-start gap-3 group" href="#">
                    <span className="material-symbols-outlined text-text-muted text-[20px] mt-0.5 group-hover:text-primary transition-colors">
                      description
                    </span>
                    <span className="text-sm text-text-muted group-hover:text-primary transition-colors leading-snug">
                      How to generate a TCC (Tax Clearance Certificate)
                    </span>
                  </a>
                </li>
                <li>
                  <a className="flex items-start gap-3 group" href="#">
                    <span className="material-symbols-outlined text-text-muted text-[20px] mt-0.5 group-hover:text-primary transition-colors">
                      update
                    </span>
                    <span className="text-sm text-text-muted group-hover:text-primary transition-colors leading-snug">
                      2024 Filing Deadline Calendar
                    </span>
                  </a>
                </li>
                <li>
                  <a className="flex items-start gap-3 group" href="#">
                    <span className="material-symbols-outlined text-text-muted text-[20px] mt-0.5 group-hover:text-primary transition-colors">
                      lock_reset
                    </span>
                    <span className="text-sm text-text-muted group-hover:text-primary transition-colors leading-snug">
                      Resetting your FIRS portal password
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
