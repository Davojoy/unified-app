import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex-1 h-full overflow-y-auto overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto p-6 md:p-8 flex flex-col gap-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-slate-900 text-3xl font-extrabold tracking-tight">
              Good Morning, Lagos Ventures
            </h2>
            <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-base">
                calendar_today
              </span>
              Tuesday, 24 October 2023
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-slate-700 text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
                <span className="material-symbols-outlined text-lg">
                  download
                </span>
                Export Report
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#13656c] hover:bg-[#0f5056] text-white rounded-lg text-sm font-bold shadow-lg shadow-[#13656c]/20 transition-all">
                <span className="material-symbols-outlined text-lg">add</span>
                New Entry
              </button>
            </div>
            <div className="h-8 w-px bg-gray-200 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <Link href="/dashboard/notifications" className="relative p-2 text-slate-400 hover:text-[#13656c] transition-colors rounded-full hover:bg-slate-100">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2.5 right-2.5 size-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </Link>
              <Link href="/dashboard/settings" className="p-2 text-slate-400 hover:text-[#13656c] transition-colors rounded-full hover:bg-slate-100">
                <span className="material-symbols-outlined">settings</span>
              </Link>
              <div className="ml-2 size-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden bg-cover bg-center cursor-pointer hover:border-[#13656c] transition-all"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4TLBWSsWjwemGlYsjsMjnU6N2eX5rM0wI8V4JpF4NvxQwOae9pOiSuwLnTjHnGoKzzTGKo3nCOtcKCZoqUbode9Y583wIrGHTFTJKO7hJPLDjrWTi6k8VbvtgjNtSDBm1FaUBfmYq2nlgKikFvHB5egCe0wEDewnhD6X2jeZgIHYy-t_LnYEomNeLGJVu7JoLOCJXi-XkQU8tbjOZdGk2CECbMQ_cf1i0zW2em8urpLEWyiLBRC9RCMb9sRlOxU31FL-AJW_Kmjzb")',
                }}
              ></div>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft flex flex-col gap-4 group hover:border-[#13656c]/30 transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-green-50 text-green-600">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold">
                +12.5%
              </span>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">
                Total Income
              </p>
              <h3 className="text-slate-900 text-2xl lg:text-3xl font-bold tracking-tight">
                ₦ 5,450,000
              </h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft flex flex-col gap-4 group hover:border-[#13656c]/30 transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-orange-50 text-orange-600">
                <span className="material-symbols-outlined">trending_down</span>
              </div>
              <span className="px-2 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold">
                +5.2%
              </span>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">
                Total Expenses
              </p>
              <h3 className="text-slate-900 text-2xl lg:text-3xl font-bold tracking-tight">
                ₦ 3,200,000
              </h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft flex flex-col gap-4 group hover:border-[#13656c]/30 transition-all">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-slate-50 text-slate-600">
                <span className="material-symbols-outlined">
                  account_balance
                </span>
              </div>
              <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                Est.
              </span>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">
                Est. Tax Liability
              </p>
              <h3 className="text-slate-900 text-2xl lg:text-3xl font-bold tracking-tight">
                ₦ 168,750
              </h3>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
          {/* Center Column */}
          <div className="xl:col-span-2 flex flex-col gap-6">
            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft">
              <h3 className="text-slate-900 text-lg font-bold mb-4">
                Quick Actions
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 flex flex-col items-start gap-3 p-4 rounded-xl border border-dashed border-[#13656c] bg-[#13656c]/5 hover:bg-[#13656c]/10 transition-colors cursor-pointer group text-left">
                  <div className="p-2 bg-white rounded-lg text-[#13656c] shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">
                      cloud_upload
                    </span>
                  </div>
                  <div>
                    <p className="text-[#13656c] font-bold text-sm">
                      Upload Bank Statement
                    </p>
                    <p className="text-slate-500 text-xs mt-1">
                      Drag & drop PDF or CSV files here
                    </p>
                  </div>
                </button>
                <button className="flex-1 flex flex-col items-start gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-[#13656c]/50 transition-colors cursor-pointer group text-left">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:text-[#13656c] transition-colors">
                    <span className="material-symbols-outlined">receipt</span>
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">
                      Generate Invoice
                    </p>
                    <p className="text-slate-500 text-xs mt-1">
                      Create and send to clients
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Cash Flow Forecast with SVG */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-slate-900 text-lg font-bold">
                      Cash Flow Forecast
                    </h3>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded">
                      Next 3 Months
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm">
                    Based on historical data & upcoming tax deadlines.
                  </p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 px-4 py-3 rounded-xl flex items-center gap-3">
                  <div>
                    <p className="text-emerald-800 text-xs font-bold uppercase tracking-wider">
                      Projected Balance
                    </p>
                    <p className="text-emerald-700 text-xl font-extrabold tracking-tight">
                      ₦ 7,850,000
                    </p>
                  </div>
                  <div className="flex items-center justify-center size-8 bg-emerald-100 rounded-full text-emerald-600">
                    <span className="material-symbols-outlined text-lg">
                      trending_up
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative w-full h-56 md:h-64">
                <div className="absolute top-0 right-0 flex items-center gap-4 text-xs font-bold pointer-events-none z-10">
                  <div className="flex items-center gap-2 px-2 py-1 bg-white/50 rounded-md backdrop-blur-sm">
                    <span className="size-2.5 rounded-full bg-emerald-500 shadow-sm"></span>
                    <span className="text-emerald-700">
                      Inflows
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 bg-white/50 rounded-md backdrop-blur-sm">
                    <span className="size-2.5 rounded-full bg-slate-400 shadow-sm"></span>
                    <span className="text-slate-600">
                      Outflows
                    </span>
                  </div>
                </div>
                <svg
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                  viewBox="0 0 800 200"
                >
                  <defs>
                    <linearGradient
                      id="inflowGradient"
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#10b981"
                        stopOpacity="0.2"
                      ></stop>
                      <stop
                        offset="100%"
                        stopColor="#10b981"
                        stopOpacity="0"
                      ></stop>
                    </linearGradient>
                    <linearGradient
                      id="outflowGradient"
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#94a3b8"
                        stopOpacity="0.2"
                      ></stop>
                      <stop
                        offset="100%"
                        stopColor="#94a3b8"
                        stopOpacity="0"
                      ></stop>
                    </linearGradient>
                  </defs>
                  <line
                    className="stroke-slate-100"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                    x1="0"
                    x2="800"
                    y1="50"
                    y2="50"
                  ></line>
                  <line
                    className="stroke-slate-100"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                    x1="0"
                    x2="800"
                    y1="100"
                    y2="100"
                  ></line>
                  <line
                    className="stroke-slate-100"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                    x1="0"
                    x2="800"
                    y1="150"
                    y2="150"
                  ></line>
                  <path
                    d="M0,140 C100,145 200,130 266,135 S400,160 533,120 S666,130 800,140 V200 H0 Z"
                    fill="url(#outflowGradient)"
                  ></path>
                  <path
                    className="stroke-slate-400"
                    d="M0,140 C100,145 200,130 266,135 S400,160 533,120 S666,130 800,140"
                    fill="none"
                    strokeWidth="2"
                  ></path>
                  <path
                    d="M0,120 C100,90 200,110 266,80 S400,40 533,60 S666,20 800,50 V200 H0 Z"
                    fill="url(#inflowGradient)"
                  ></path>
                  <path
                    className="stroke-emerald-500"
                    d="M0,120 C100,90 200,110 266,80 S400,40 533,60 S666,20 800,50"
                    fill="none"
                    strokeWidth="2"
                  ></path>
                  <circle
                    className="fill-emerald-500 stroke-white stroke-2 shadow-sm"
                    cx="600"
                    cy="45"
                    r="4"
                  ></circle>
                  <g transform="translate(560, 10)">
                    <rect
                      className="fill-white stroke-emerald-100"
                      height="24"
                      rx="4"
                      width="80"
                    ></rect>
                    <text
                      className="text-[10px] font-bold fill-emerald-600 font-sans"
                      textAnchor="middle"
                      x="40"
                      y="16"
                    >
                      Est. +₦2.1M
                    </text>
                  </g>
                </svg>
                <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs font-medium text-slate-400 px-2">
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                  <span>Jan</span>
                </div>
              </div>
            </div>

            {/* Recent Activity Table */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-soft flex-1">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-slate-900 text-lg font-bold">
                  Recent Activity
                </h3>
                <a
                  className="text-[#13656c] text-sm font-bold hover:underline"
                  href="#"
                >
                  View All
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-medium text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 rounded-tl-lg">Date</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right rounded-tr-lg">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="group hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs font-semibold">
                        24 Oct, 2023
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold shrink-0">
                            GT
                          </div>
                          <span className="text-slate-900 font-bold text-sm">
                            Transfer from GTBank
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest">
                          Income
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-50 text-green-700">
                          <span className="size-1.5 rounded-full bg-green-500"></span>
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-green-600 text-sm">
                        + ₦ 450,000
                      </td>
                    </tr>
                    <tr className="group hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs font-semibold">
                        23 Oct, 2023
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold shrink-0">
                            AWS
                          </div>
                          <span className="text-slate-900 font-bold text-sm">
                            AWS Web Services
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest">
                          Software
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-600">
                          <span className="size-1.5 rounded-full bg-slate-400"></span>
                          Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-slate-900 text-sm">
                        - ₦ 15,200
                      </td>
                    </tr>
                    <tr className="group hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap text-xs font-semibold">
                        21 Oct, 2023
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold shrink-0">
                            J
                          </div>
                          <span className="text-slate-900 font-bold text-sm">
                            Jumia Office Supplies
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest">
                          Equipment
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-50 text-green-700">
                          <span className="size-1.5 rounded-full bg-green-500"></span>
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-black text-slate-900 text-sm">
                        - ₦ 45,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar Widgets */}
          <div className="xl:col-span-1 flex flex-col gap-6">
            {/* Compliance Card */}
            <div className="relative overflow-hidden bg-[#13656c] rounded-2xl shadow-xl shadow-[#13656c]/20 flex flex-col justify-between h-auto min-h-[300px] text-white p-6 group">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              ></div>
              <div className="absolute top-0 right-0 p-6 opacity-20 transform translate-x-1/4 -translate-y-1/4">
                <span className="material-symbols-outlined text-[180px]">
                  verified_user
                </span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded bg-white/20 text-xs font-bold backdrop-blur-sm">
                    FIRS Status
                  </span>
                  <span className="size-1.5 rounded-full bg-green-400 animate-pulse"></span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">
                  Tax Compliant
                </h3>
                <p className="text-[#e7f0f1] text-sm mt-1">
                  Your business is in good standing.
                </p>
              </div>
              <div className="relative z-10 flex flex-col gap-4 mt-8">
                <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#e7f0f1]">
                      Next Filing: VAT
                    </span>
                    <span className="text-sm font-bold text-white">Oct 21</span>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-1.5">
                    <div
                      className="bg-[#d4af37] h-1.5 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-[#e7f0f1] mt-2 text-right">
                    3 days remaining
                  </p>
                </div>
                <button className="w-full py-3 bg-white text-[#13656c] font-bold rounded-lg hover:bg-[#e7f0f1] transition-colors shadow-sm">
                  View Compliance Report
                </button>
              </div>
            </div>

            {/* Tax Tip Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-soft overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center size-8 rounded-full bg-[#13656c]/10 text-[#13656c]">
                    <span className="material-symbols-outlined text-lg">
                      lightbulb
                    </span>
                  </div>
                  <h3 className="text-slate-900 font-bold text-base">
                    Tax Savings Tip
                  </h3>
                </div>
                <div className="relative pl-4 border-l-2 border-[#13656c]/20">
                  <p className="text-slate-600 text-sm italic mb-3">
                    "Register for VAT to claim input tax on business purchases
                    like equipment and supplies."
                  </p>
                  <a
                    className="text-[#13656c] text-xs font-bold hover:underline flex items-center gap-1 group"
                    href="#"
                  >
                    Learn more
                    <span className="material-symbols-outlined text-[14px] group-hover:translate-x-0.5 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
              <div className="px-6 py-3 bg-slate-50 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  Tip 2 of 5
                </span>
                <div className="flex gap-2">
                  <button className="size-6 flex items-center justify-center rounded-full bg-white border border-gray-200 text-slate-400 hover:text-[#13656c] hover:border-[#13656c] transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-sm">
                      chevron_left
                    </span>
                  </button>
                  <button className="size-6 flex items-center justify-center rounded-full bg-white border border-gray-200 text-slate-400 hover:text-[#13656c] hover:border-[#13656c] transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-sm">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#d4af37]/10 text-[#d4af37] rounded-full shrink-0">
                  <span className="material-symbols-outlined">
                    support_agent
                  </span>
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm">
                    Need help filing?
                  </h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    Our dedicated tax consultants are available for a chat.
                  </p>
                  <button className="mt-3 text-[#13656c] text-sm font-bold hover:underline">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
