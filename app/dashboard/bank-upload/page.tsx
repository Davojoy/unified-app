export default function BankUploadPage() {
  return (
    <>
      <header className="shrink-0 pb-6 border-b border-gray-100">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Bank Feeds &amp; Uploads
            </h2>
            <p className="text-slate-500 mt-2 text-lg">
              Import your statements for automated categorization.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 hover:bg-slate-50 transition-all text-sm font-bold text-slate-600 hover:text-[#13656c] bg-white shadow-sm">
              <span className="material-symbols-outlined text-[20px]">
                history
              </span>
              History
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#13656c] hover:bg-[#0f5056] shadow-lg shadow-[#13656c]/20 transition-all text-sm font-bold text-white">
              <span className="material-symbols-outlined text-[20px]">
                add_link
              </span>
              Connect Bank API
            </button>
          </div>
        </div>
      </header>

      {/* Upload Zone */}
      <section className="w-full mt-8">
        <div className="group relative flex flex-col items-center justify-center w-full h-72 rounded-2xl border-2 border-dashed border-gray-300 bg-white hover:border-[#13656c] hover:bg-[#13656c]/5 transition-all cursor-pointer shadow-soft">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 text-xs font-semibold text-slate-500 border border-gray-100">
            <span className="material-symbols-outlined text-[14px]">lock</span>
            Encrypted &amp; Secure
          </div>
          <div className="flex flex-col items-center text-center p-6 gap-4 pointer-events-none">
            <div className="size-16 rounded-2xl bg-[#13656c]/10 flex items-center justify-center text-[#13656c] mb-2 group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-4xl">
                cloud_upload
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xl font-bold text-slate-900">
                Click to upload or drag and drop
              </p>
              <p className="text-slate-500">PDF, CSV, or Excel (max. 10MB)</p>
            </div>
            <button className="mt-2 px-6 py-2 rounded-lg bg-[#13656c] text-white text-sm font-bold hover:shadow-lg transition-all pointer-events-auto">
              Select File
            </button>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Processing List & Verification Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 h-full">
        {/* Left Column: Recent Activity / Status */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
            <button className="text-sm font-bold text-[#13656c] hover:underline">
              View All
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {/* Processing Item */}
            <div className="bg-white p-4 rounded-xl shadow-soft border border-gray-200 flex gap-4 items-start relative overflow-hidden">
              <div className="absolute bottom-0 left-0 h-1 bg-[#13656c] w-2/3 animate-pulse"></div>
              <div className="shrink-0 size-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <span className="material-symbols-outlined">
                  picture_as_pdf
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-slate-900 truncate">
                    GTBank_Statement_Oct_2023.pdf
                  </p>
                  <span className="shrink-0 text-xs font-bold text-[#13656c] bg-[#13656c]/10 px-2 py-0.5 rounded-full">
                    Processing...
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-2">Uploaded just now</p>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className="bg-[#13656c] h-1.5 rounded-full"
                    style={{ width: "65%" }}
                  ></div>
                </div>
              </div>
            </div>
            {/* Completed Item */}
            <div className="bg-white p-4 rounded-xl shadow-soft border border-gray-200 flex gap-4 items-center group cursor-pointer hover:border-[#13656c]/50 transition-colors">
              <div className="shrink-0 size-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <span className="material-symbols-outlined">table_view</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-slate-900 truncate">
                    AccessBank_Sept_Transactions.csv
                  </p>
                  <span className="material-symbols-outlined text-emerald-500 text-[20px]">
                    check_circle
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-xs text-slate-500">245 Transactions</p>
                  <span className="size-1 rounded-full bg-slate-300"></span>
                  <p className="text-xs text-slate-500">Ready to review</p>
                </div>
              </div>
            </div>
            {/* Warning/Review Item */}
            <div className="bg-white p-4 rounded-xl shadow-soft border border-gray-200 flex gap-4 items-center opacity-70 hover:opacity-100 transition-opacity">
              <div className="shrink-0 size-12 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <p className="font-bold text-slate-900 truncate">
                    UBA_Aug_Statement_Error.pdf
                  </p>
                </div>
                <p className="text-xs text-orange-600 font-medium">
                  Parsing failed. Please re-upload.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column: Verification Bento Grid */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Verification Preview
            </h3>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-[#13656c] transition-colors">
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>
          </div>
          {/* Bento Grid Wrapper */}
          <div className="grid grid-cols-2 gap-4">
            {/* Stat Card 1 */}
            <div className="col-span-1 bg-[#13656c] text-white p-5 rounded-xl shadow-lg shadow-[#13656c]/20 flex flex-col justify-between h-32 relative overflow-hidden">
              {/* Decorative pattern */}
              <div className="absolute -right-4 -bottom-4 text-white/10">
                <span className="material-symbols-outlined text-[100px]">
                  account_balance
                </span>
              </div>
              <p className="text-[#e7f0f1] text-sm font-medium z-10">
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
            <div className="col-span-1 bg-white p-5 rounded-xl shadow-soft border border-gray-200 flex flex-col justify-between h-32">
              <div className="flex justify-between items-start">
                <p className="text-slate-500 text-sm font-medium">
                  Transactions
                </p>
                <span className="bg-slate-50 text-slate-700 text-xs font-bold px-2 py-1 rounded border border-gray-100">
                  High Confidence
                </span>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">245</p>
                <p className="text-xs text-emerald-600 font-bold mt-1">
                  240 Auto-categorized
                </p>
              </div>
            </div>
            {/* Transaction List Card (Wide) */}
            <div className="col-span-2 bg-white rounded-xl shadow-soft border border-gray-200 overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-slate-50/50">
                <p className="text-sm font-bold text-slate-900">
                  Sample Transactions
                </p>
                <button className="text-xs font-bold text-[#13656c] uppercase tracking-wide">
                  Review All
                </button>
              </div>
              {/* Table Header */}
              <div className="grid grid-cols-12 px-5 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/30">
                <div className="col-span-2">Date</div>
                <div className="col-span-5">Description</div>
                <div className="col-span-3 text-right">Amount</div>
                <div className="col-span-2 text-center">Cat.</div>
              </div>
              {/* Rows */}
              <div className="divide-y divide-gray-100">
                {/* Row 1 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-slate-50 transition-colors group">
                  <div className="col-span-2 text-sm text-slate-500">
                    Oct 24
                  </div>
                  <div className="col-span-5 text-sm font-bold text-slate-900 truncate pr-2">
                    PAYSTACK: TRANSFER TO MAIN
                  </div>
                  <div className="col-span-3 text-sm font-medium text-emerald-600 text-right">
                    ₦ 150,000.00
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Sales"
                    >
                      payments
                    </span>
                  </div>
                </div>
                {/* Row 2 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-slate-50 transition-colors group">
                  <div className="col-span-2 text-sm text-slate-500">
                    Oct 23
                  </div>
                  <div className="col-span-5 text-sm font-bold text-slate-900 truncate pr-2">
                    PHCN ELECTRICITY BILL
                  </div>
                  <div className="col-span-3 text-sm font-medium text-slate-900 text-right">
                    - ₦ 25,000.00
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-orange-50 text-orange-600 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Utilities"
                    >
                      lightbulb
                    </span>
                  </div>
                </div>
                {/* Row 3 */}
                <div className="grid grid-cols-12 px-5 py-3 items-center hover:bg-slate-50 transition-colors group">
                  <div className="col-span-2 text-sm text-slate-500">
                    Oct 22
                  </div>
                  <div className="col-span-5 text-sm font-bold text-slate-900 truncate pr-2">
                    AWS EMEA SERVICE CHARGE
                  </div>
                  <div className="col-span-3 text-sm font-medium text-slate-900 text-right">
                    - ₦ 45,200.50
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <span
                      className="size-6 rounded bg-blue-50 text-blue-600 flex items-center justify-center material-symbols-outlined text-[16px]"
                      title="Software"
                    >
                      cloud
                    </span>
                  </div>
                </div>
              </div>
              {/* Action Footer */}
              <div className="p-4 bg-slate-50 border-t border-gray-200 flex justify-end gap-3">
                <button className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-900">
                  Dismiss
                </button>
                <button className="px-4 py-2 rounded-lg bg-[#13656c] text-white text-sm font-bold shadow-lg shadow-[#13656c]/20 hover:bg-[#0f5056] transition-colors flex items-center gap-2">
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
