export default function SettingsPage() {
  return (
    <>
      {/* Header */}
      <header className="bg-white dark:bg-background-card border-b border-neutral-light dark:border-white/5 px-8 py-5 flex justify-between items-center z-10">
        <div className="max-w-4xl w-full mx-auto">
          <h1 className="text-2xl font-bold text-text-main dark:text-white tracking-tight">
            Business Profile
          </h1>
          <p className="text-text-muted text-sm mt-1">
            Manage your company details, legal structure, and connected tax
            information.
          </p>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {/* Card 1: Company Information */}
          <section className="bg-white dark:bg-background-card rounded-lg border border-neutral-light dark:border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-light dark:border-white/5 bg-neutral-light/50 dark:bg-white/5">
              <h2 className="text-lg font-bold text-text-main dark:text-white">
                Company Information
              </h2>
            </div>
            <div className="p-6 flex flex-col gap-6">
              {/* Logo Upload */}
              <div className="flex items-center justify-between p-4 bg-neutral-light dark:bg-background-dark rounded-lg border border-neutral-light dark:border-white/5 border-dashed">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-white dark:bg-background-card border border-neutral-light dark:border-white/10 flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-3xl text-primary">
                      storefront
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-main dark:text-white">
                      Company Logo
                    </p>
                    <p className="text-xs text-text-muted mt-1">
                      Recommended 400x400px. Max 2MB.
                    </p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors px-4 py-2 hover:bg-primary/5 rounded">
                  Upload New
                </button>
              </div>
              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-text-main dark:text-white">
                    Legal Business Name
                  </span>
                  <input
                    className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-4"
                    placeholder="e.g. Dangote Industries"
                    type="text"
                    defaultValue="Lagos Ventures Ltd."
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-text-main dark:text-white">
                    Trading Name
                  </span>
                  <input
                    className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-4"
                    placeholder="e.g. Dangote Cement"
                    type="text"
                    defaultValue="Lagos Ventures"
                  />
                </label>
              </div>
              {/* Contact Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-text-main dark:text-white">
                    Business Email
                  </span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted material-symbols-outlined text-[20px]">
                      mail
                    </span>
                    <input
                      className="h-12 w-full pl-10 rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm"
                      type="email"
                      defaultValue="accounts@lagosventures.ng"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-text-main dark:text-white">
                    Phone Number
                  </span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm font-medium">
                      +234
                    </span>
                    <input
                      className="h-12 w-full pl-14 rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm"
                      type="tel"
                      defaultValue="803 123 4567"
                    />
                  </div>
                </label>
              </div>
              {/* Address */}
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Registered Address
                </span>
                <textarea
                  className="rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm min-h-[100px] resize-y p-3"
                  placeholder="Street address, LGA, State"
                  defaultValue="14B Victoria Island, Lagos, Nigeria"
                ></textarea>
              </label>
            </div>
          </section>

          {/* Card 2: Legal Structure */}
          <section className="bg-white dark:bg-background-card rounded-lg border border-neutral-light dark:border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-light dark:border-white/5 bg-neutral-light/50 dark:bg-white/5">
              <h2 className="text-lg font-bold text-text-main dark:text-white">
                Legal Structure
              </h2>
            </div>
            <div className="p-6 grid md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Business Type
                </span>
                <select className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-3">
                  <option>Sole Proprietorship</option>
                  <option selected>Private Limited Company (Ltd)</option>
                  <option>Public Limited Company (PLC)</option>
                  <option>Partnership</option>
                  <option>NGO / Non-Profit</option>
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Date of Incorporation
                </span>
                <input
                  className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-4"
                  type="date"
                  defaultValue="2021-03-15"
                />
              </label>
            </div>
          </section>

          {/* Card 3: Tax Identification */}
          <section className="bg-white dark:bg-background-card rounded-lg border border-neutral-light dark:border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-light dark:border-white/5 bg-neutral-light/50 dark:bg-white/5 flex justify-between items-center">
              <h2 className="text-lg font-bold text-text-main dark:text-white">
                Tax Identification
              </h2>
              <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded font-bold">
                <span className="material-symbols-outlined text-[14px]">
                  verified
                </span>
                Verified
              </div>
            </div>
            <div className="p-6 grid md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Tax Identification Number (TIN)
                </span>
                <div className="relative">
                  <input
                    className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm font-mono tracking-wide px-4"
                    type="text"
                    defaultValue="23049182-0001"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-primary material-symbols-outlined text-[20px]">
                    check_circle
                  </span>
                </div>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  VAT Registration Number
                </span>
                <input
                  className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-4"
                  placeholder="Enter VAT Number"
                  type="text"
                />
              </label>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Tax Office Jurisdiction
                </span>
                <select className="h-12 w-full rounded-lg border-gray-300 dark:border-white/10 bg-white dark:bg-background-dark text-text-main dark:text-white focus:border-primary focus:ring-primary/20 text-sm px-3">
                  <option>FIRS - Ikoyi MSTO</option>
                  <option>FIRS - Victoria Island MSTO</option>
                  <option>FIRS - Ikeja MSTO</option>
                  <option>LIRS - Eti-Osa</option>
                </select>
              </label>
            </div>
          </section>

          {/* Card 4: Bank Account Links */}
          <section className="bg-white dark:bg-background-card rounded-lg border border-neutral-light dark:border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-light dark:border-white/5 bg-neutral-light/50 dark:bg-white/5 flex justify-between items-center">
              <h2 className="text-lg font-bold text-text-main dark:text-white">
                Bank Account Links
              </h2>
              <span className="text-xs font-medium text-text-muted bg-white dark:bg-background-dark border border-neutral-light dark:border-white/10 px-2 py-1 rounded">
                2 Connected
              </span>
            </div>
            <div className="p-6">
              {/* Instruction/Empty State Hint */}
              <div className="mb-5 flex gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg items-start border border-blue-100 dark:border-blue-900/30">
                <span className="material-symbols-outlined text-[20px] mt-0.5">
                  info
                </span>
                <p className="text-sm leading-relaxed">
                  Connect your corporate bank accounts to automatically import
                  transaction statements for easier reconciliation.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {/* Connected Bank 1 */}
                <div className="flex items-center justify-between p-4 rounded-lg border border-neutral-light dark:border-white/10 hover:border-primary/30 transition-colors group bg-white dark:bg-background-dark">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center overflow-hidden border border-gray-100">
                      {/* Simple abstract logo for GTBank */}
                      <div className="w-4 h-4 bg-orange-500 transform rotate-45"></div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-main dark:text-white">
                        GTBank Corporate
                      </p>
                      <p className="text-xs text-text-muted font-mono">
                        **** 4321 • Savings
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      Active
                    </span>
                    <button
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      title="Disconnect Account"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        link_off
                      </span>
                    </button>
                  </div>
                </div>
                {/* Connected Bank 2 */}
                <div className="flex items-center justify-between p-4 rounded-lg border border-neutral-light dark:border-white/10 hover:border-primary/30 transition-colors group bg-white dark:bg-background-dark">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center overflow-hidden border border-gray-100">
                      {/* Simple abstract logo for Zenith */}
                      <div className="w-3 h-3 bg-red-600 rounded-sm"></div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-main dark:text-white">
                        Zenith Bank
                      </p>
                      <p className="text-xs text-text-muted font-mono">
                        **** 9982 • Current
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      Active
                    </span>
                    <button
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      title="Disconnect Account"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        link_off
                      </span>
                    </button>
                  </div>
                </div>
                {/* Add New Button */}
                <button className="mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-dashed border-gray-300 dark:border-white/10 text-text-muted hover:text-primary hover:border-primary hover:bg-primary/5 transition-all">
                  <span className="material-symbols-outlined text-[20px]">
                    add_circle
                  </span>
                  <span className="text-sm font-semibold">
                    Connect New Account
                  </span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="sticky bottom-0 left-0 w-full bg-white/90 dark:bg-background-card/90 backdrop-blur-sm border-t border-neutral-light dark:border-white/5 p-4 md:px-8 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <p className="text-xs text-text-muted hidden md:block">
            Last saved: Today at 09:42 AM
          </p>
          <div className="flex gap-4 ml-auto">
            <button className="px-6 py-2.5 rounded-lg border border-gray-300 dark:border-white/10 text-text-main dark:text-gray-300 text-sm font-semibold hover:bg-neutral-light dark:hover:bg-white/5 transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover shadow-sm hover:shadow transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                save
              </span>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
