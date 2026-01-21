export default function DashboardPage() {
  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-text-muted text-sm font-medium mb-1">Overview</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Good evening,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Lagos Ventures
            </span>
          </h2>
          <div className="flex items-center gap-2 mt-3 text-text-muted text-sm">
            <span className="material-symbols-outlined text-[18px]">
              calendar_today
            </span>
            <span>Oct 1, 2023 - Oct 31, 2023</span>
            <span className="material-symbols-outlined text-[16px] cursor-pointer hover:text-white">
              expand_more
            </span>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded font-bold shadow-neon transition-all transform hover:-translate-y-0.5 active:translate-y-0">
          <span className="material-symbols-outlined text-[20px]">
            upload_file
          </span>
          <span>Upload Bank Statement</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Income */}
        <div className="bg-background-card p-6 rounded border border-[#2c333a] flex flex-col gap-4 relative overflow-hidden group hover:border-primary/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-primary">
              payments
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-text-muted text-sm font-medium">Total Income</p>
            <p className="text-2xl lg:text-3xl font-bold text-white tracking-tight font-mono">
              ₦ 4,500,000
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-success/10 text-success px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">
                trending_up
              </span>
              12%
            </div>
            <span className="text-text-muted text-xs">vs last month</span>
          </div>
          {/* Decorative Sparkline */}
          <svg
            className="absolute bottom-0 left-0 w-full h-12 text-primary opacity-20"
            preserveAspectRatio="none"
            viewBox="0 0 100 20"
          >
            <path d="M0 15 Q25 5 50 12 T100 8 L100 20 L0 20 Z" fill="currentColor"></path>
          </svg>
        </div>

        {/* Total Expenses */}
        <div className="bg-background-card p-6 rounded border border-[#2c333a] flex flex-col gap-4 relative overflow-hidden group hover:border-danger/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-danger">
              shopping_cart_checkout
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-text-muted text-sm font-medium">Total Expenses</p>
            <p className="text-2xl lg:text-3xl font-bold text-white tracking-tight font-mono">
              ₦ 2,100,000
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-danger/10 text-danger px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">
                trending_down
              </span>
              5%
            </div>
            <span className="text-text-muted text-xs">vs last month</span>
          </div>
        </div>

        {/* Estimated Tax */}
        <div className="bg-background-card p-6 rounded border border-[#2c333a] flex flex-col gap-4 relative overflow-hidden group hover:border-white/20 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-white">
              account_balance
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-text-muted text-sm font-medium">
              Est. Tax Liability
            </p>
            <p className="text-2xl lg:text-3xl font-bold text-white tracking-tight font-mono">
              ₦ 187,500
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-success/10 text-success px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">
                trending_up
              </span>
              2%
            </div>
            <span className="text-text-muted text-xs">projection</span>
          </div>
        </div>
      </div>

      {/* Middle Section: Chart & Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cash Flow Chart */}
        <div className="lg:col-span-2 bg-background-card rounded border border-[#2c333a] p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-bold text-lg">Cash Flow Analysis</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-xs text-text-muted">
                <span className="w-2 h-2 rounded-full bg-primary shadow-neon-sm"></span>{" "}
                Income
              </span>
              <span className="flex items-center gap-1 text-xs text-text-muted">
                <span className="w-2 h-2 rounded-full bg-gray-500"></span>{" "}
                Expenses
              </span>
            </div>
          </div>
          <div className="flex-1 min-h-[250px] relative w-full flex items-end gap-2 md:gap-4 px-2">
            {/* Chart Bars / Lines Visualization (CSS Only) */}
            <div className="absolute inset-0 grid grid-rows-4 gap-0 pointer-events-none">
              <div className="border-b border-[#2c333a] w-full h-full"></div>
              <div className="border-b border-[#2c333a] w-full h-full"></div>
              <div className="border-b border-[#2c333a] w-full h-full"></div>
              <div className="w-full h-full"></div>
            </div>
            {/* Mock Chart Data - Using flex items for a bar chart representation */}
            <div className="w-full h-full flex items-end justify-between relative z-10 pt-8">
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[40%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[60%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded transition-opacity whitespace-nowrap">
                  ₦ 1.2M
                </div>
              </div>
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[55%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[75%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
              </div>
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[30%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[50%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
              </div>
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[70%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[85%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
              </div>
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[45%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[65%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
              </div>
              <div className="w-8 md:w-12 bg-[#2c333a] rounded-t-sm h-[60%] relative group">
                <div className="absolute bottom-0 w-full bg-primary/20 h-[90%] border-t-2 border-primary rounded-t-sm shadow-neon-sm"></div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-xs text-text-muted px-2 font-mono">
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
          </div>
        </div>

        {/* Tax Health Widget */}
        <div className="bg-background-card rounded border border-[#2c333a] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <h3 className="text-white font-bold text-lg mb-2">
                Tax Compliance
              </h3>
              <span className="material-symbols-outlined text-primary text-[24px]">
                verified_user
              </span>
            </div>
            <p className="text-text-muted text-sm mb-6">
              Your VAT filing is due soon. Stay compliant to avoid penalties.
            </p>
            <div className="relative w-full h-4 bg-[#1c2126] rounded-full mb-2 overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-emerald-400 w-[80%] rounded-full shadow-neon-sm"></div>
            </div>
            <div className="flex justify-between text-xs font-medium mb-6">
              <span className="text-white">80% Prepared</span>
              <span className="text-danger">Due in 5 Days</span>
            </div>
          </div>
          <div className="bg-[#1c2126] p-4 rounded border border-[#2c333a]">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded bg-background-main border border-[#2c333a]">
                <span className="material-symbols-outlined text-white text-[20px]">
                  description
                </span>
              </div>
              <div>
                <p className="text-white text-sm font-bold">VAT Return Q3</p>
                <p className="text-xs text-text-muted">Deadline: Oct 21</p>
              </div>
            </div>
            <button className="w-full py-2 rounded border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-sm font-bold">
              Review &amp; File Now
            </button>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-background-card rounded border border-[#2c333a] flex flex-col overflow-hidden mb-10">
        <div className="p-6 border-b border-[#2c333a] flex items-center justify-between">
          <h3 className="text-white font-bold text-lg">Recent Transactions</h3>
          <button className="text-primary text-sm font-bold hover:text-white transition-colors">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1c2126] text-text-muted text-xs uppercase tracking-wider">
                <th className="p-4 font-medium border-b border-[#2c333a]">
                  Date
                </th>
                <th className="p-4 font-medium border-b border-[#2c333a]">
                  Description
                </th>
                <th className="p-4 font-medium border-b border-[#2c333a]">
                  Category
                </th>
                <th className="p-4 font-medium border-b border-[#2c333a] text-right">
                  Amount
                </th>
                <th className="p-4 font-medium border-b border-[#2c333a]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="group hover:bg-[#2c333a]/50 transition-colors border-b border-[#2c333a]">
                <td className="p-4 text-text-muted font-mono">Oct 24, 2023</td>
                <td className="p-4 text-white font-medium">
                  GTBank Transfer - Client Payment
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Sales
                  </span>
                </td>
                <td className="p-4 text-right text-success font-bold font-mono">
                  + ₦ 450,000.00
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-success text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-success"></span>{" "}
                    Cleared
                  </div>
                </td>
              </tr>
              <tr className="group hover:bg-[#2c333a]/50 transition-colors border-b border-[#2c333a]">
                <td className="p-4 text-text-muted font-mono">Oct 23, 2023</td>
                <td className="p-4 text-white font-medium">
                  MainOne Internet Subscription
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    Utilities
                  </span>
                </td>
                <td className="p-4 text-right text-white font-mono">
                  - ₦ 45,000.00
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-success text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-success"></span>{" "}
                    Cleared
                  </div>
                </td>
              </tr>
              <tr className="group hover:bg-[#2c333a]/50 transition-colors border-b border-[#2c333a]">
                <td className="p-4 text-text-muted font-mono">Oct 22, 2023</td>
                <td className="p-4 text-white font-medium">
                  Jumia Office Supplies
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    Operations
                  </span>
                </td>
                <td className="p-4 text-right text-white font-mono">
                  - ₦ 22,500.00
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-text-muted text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500"></span>{" "}
                    Pending
                  </div>
                </td>
              </tr>
              <tr className="group hover:bg-[#2c333a]/50 transition-colors">
                <td className="p-4 text-text-muted font-mono">Oct 20, 2023</td>
                <td className="p-4 text-white font-medium">
                  Cowrywise Investment Deposit
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    Asset
                  </span>
                </td>
                <td className="p-4 text-right text-white font-mono">
                  - ₦ 100,000.00
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-success text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-success"></span>{" "}
                    Cleared
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
