export default function BankUploadPage() {
  return (
    <>
      <header className="shrink-0 pb-6 border-b border-transparent">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Bank Feeds &amp; Uploads
            </h2>
            <p className="text-text-muted mt-2 text-lg">
              Import your statements for automated categorization.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2c333a] hover:bg-background-card transition-all text-sm font-bold text-text-muted hover:text-white bg-transparent">
              <span className="material-symbols-outlined text-[20px]">
                history
              </span>
              History
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all text-sm font-bold text-white">
              <span className="material-symbols-outlined text-[20px]">
                add_link
              </span>
              Connect Bank API
            </button>
          </div>
        </div>
      </header>

      {/* Upload Zone */}
      <section className="w-full">
        <div className="group relative flex flex-col items-center justify-center w-full h-72 rounded-2xl border-2 border-dashed border-[#2c333a] bg-background-card hover:border-primary hover:bg-primary/5 transition-all cursor-pointer shadow-sm">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c2126] text-xs font-semibold text-text-muted">
            <span className="material-symbols-outlined text-[14px]">lock</span>
            Encrypted &amp; Secure
          </div>
          <div className="flex flex-col items-center text-center p-6 gap-4 pointer-events-none">
            <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-4xl">
                cloud_upload
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xl font-bold text-white">
                Click to upload or drag and drop
              </p>
              <p className="text-text-muted">PDF, CSV, or Excel (max. 10MB)</p>
            </div>
            <button className="mt-2 px-6 py-2 rounded-lg bg-white text-background-main text-sm font-bold hover:shadow-lg transition-all pointer-events-auto">
              Select File
            </button>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Processing List & Verification Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* Left Column: Recent Activity / Status */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Recent Activity</h3>
            <button className="text-sm font-bold text-primary hover:underline">
              View All
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {/* Processing Item */}
            <div className="bg-background-card p-4 rounded-xl shadow-sm border border-[#2c333a] flex gap-4 items-start relative overflow-hidden">
              <div className="absolute bottom-0 left-0 h-1 bg-primary w-2/3 animate-pulse"></div>
              <div className="shrink-0 size-12 rounded-lg bg-blue-900/20 text-blue-400 flex items-center justify-center">
                <span className="material-symbols-outlined">
                  picture_as_pdf
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-white truncate">
                    GTBank_Statement_Oct_2023.pdf
                  </p>
                  <span className="shrink-0 text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    Processing...
                  </span>
                </div>
                <p className="text-xs text-text-muted mb-2">Uploaded just now</p>
                <div className="w-full bg-[#1c2126] rounded-full h-1.5">
                  <div
                    className="bg-primary h-1.5 rounded-full"
                    style={{ width: "65%" }}
                  ></div>
                </div>
              </div>
            </div>
            {/* Completed Item */}
            <div className="bg-background-card p-4 rounded-xl shadow-sm border border-[#2c333a] flex gap-4 items-center group cursor-pointer hover:border-primary/50 transition-colors">
              <div className="shrink-0 size-12 rounded-lg bg-emerald-900/20 text-emerald-400 flex items-center justify-center">
                <span className="material-symbols-outlined">table_view</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-white truncate">
                    AccessBank_Sept_Transactions.csv
                  </p>
                  <span className="material-symbols-outlined text-emerald-500 text-[20px]">
                    check_circle
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-xs text-text-muted">245 Transactions</p>
                  <span className="size-1 rounded-full bg-slate-600"></span>
                  <p className="text-xs text-text-muted">Ready to review</p>
                </div>
              </div>
            </div>
            {/* Warning/Review Item */}
            <div className="bg-background-card p-4 rounded-xl shadow-sm border border-[#2c333a] flex gap-4 items-center opacity-60 hover:opacity-100 transition-opacity">
              <div className="shrink-0 size-12 rounded-lg bg-orange-900/20 text-orange-400 flex items-center justify-center">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-white truncate">
                    UBA_Aug_Statement_Error.pdf
                  </p>
                </div>
                <p className="text-xs text-orange-400 font-medium">
                  Parsing failed. Please re-upload.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Verification Bento Grid */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Verification Preview
            </h3>
            <div className="flex gap-2">
              <button className="p-2 text-text-muted hover:text-primary transition-colors">
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>
          </div>
          {/* Bento Grid Wrapper */}
          <div className="grid grid-cols-2 gap-4">
            {/* Stat Card 1 */}
            <div className="col-span-1 bg-primary text-white p-5 rounded-xl shadow-lg shadow-primary/20 flex flex-col justify-between h-32 relative overflow-hidden">
              {/* Decorative pattern */}
              <div className="absolute -right-4 -bottom-4 text-white/10">
                <span className="material-symbols-outlined text-[100px]">
                  account_balance
                </span>
              </div>
              <p className="text-primary-100 text-sm font-medium z-10">
                Total Inflow Found
              </p>
              <div>
                <p className="text-2xl font-black z-10 relative">₦ 4,250,000</p>
                <p className="text-xs text-white/80 mt-1 z-10 relative">
                  +12% vs last month
                </p>
              </div>
            </div>
            {/* Stat Card 2 */}
            <div className="col-span-1 bg-background-card p-5 rounded-xl shadow-sm border border-[#2c333a] flex flex-col justify-between h-32">
              <div className="flex justify-between items-start">
                <p className="text-text-muted text-sm font-medium">
                  Transactions
                </p>
                <span className="bg-[#1c2126] text-white text-xs font-bold px-2 py-1 rounded">
                  High Confidence
                </span>
              </div>
              <div>
                <p className="text-2xl font-black text-white">245</p>
                <p className="text-xs text-emerald-600 font-bold mt-1">
                  240 Auto-categorized
                </p>
              </div>
            </div>
            {/* Transaction List Card (Wide) */}
            <div className="col-span-2 bg-background-card rounded-xl shadow-sm border border-[#2c333a] overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-[#2c333a] flex justify-between items-center bg-[#1c2126]/50">
                <p className="text-sm font-bold text-white">
                  Sample Transactions
                </p>
                <button className="text-xs font-bold text-primary uppercase tracking-wide">
                  Review All
                </button>
              </div>
              {/* Table Header */}
              <div className="grid grid-cols-12 px-5 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                <div className="col-span-2">Date</div>
                <div className="col-span-5">Description</div>
                <div className="col-span-3 text-right">Amount</div>
                <div className="col-span-2 text-center">Cat.</div>
              </div>
              {/* Rows */}
              <div className="divide-y divide-[#2c333a]">
                {/* Row 1 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-[#1c2126]/50 transition-colors group">
                  <div className="col-span-2 text-sm text-text-muted">
                    Oct 24
                  </div>
                  <div className="col-span-5 text-sm font-bold text-white truncate pr-2">
                    PAYSTACK: TRANSFER TO MAIN
                  </div>
                  <div className="col-span-3 text-sm font-medium text-emerald-500 text-right">
                    ₦ 150,000.00
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-emerald-900/20 text-emerald-500 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Sales"
                    >
                      payments
                    </span>
                  </div>
                </div>
                {/* Row 2 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-[#1c2126]/50 transition-colors group">
                  <div className="col-span-2 text-sm text-text-muted">
                    Oct 23
                  </div>
                  <div className="col-span-5 text-sm font-bold text-white truncate pr-2">
                    PHCN ELECTRICITY BILL
                  </div>
                  <div className="col-span-3 text-sm font-medium text-white text-right">
                    - ₦ 25,000.00
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-orange-900/20 text-orange-500 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Utilities"
                    >
                      lightbulb
                    </span>
                  </div>
                </div>
                {/* Row 3 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-[#1c2126]/50 transition-colors group">
                  <div className="col-span-2 text-sm text-text-muted">
                    Oct 22
                  </div>
                  <div className="col-span-5 text-sm font-bold text-white truncate pr-2">
                    AWS EMEA SERVICE CHARGE
                  </div>
                  <div className="col-span-3 text-sm font-medium text-white text-right">
                    - ₦ 45,200.50
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-blue-900/20 text-blue-500 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Software"
                    >
                      cloud
                    </span>
                  </div>
                </div>
              </div>
              {/* Action Footer */}
              <div className="p-4 bg-[#1c2126] border-t border-[#2c333a] flex justify-end gap-3">
                <button className="px-4 py-2 text-sm font-bold text-text-muted hover:text-white">
                  Dismiss
                </button>
                <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-colors flex items-center gap-2">
                  Confirm Import
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
