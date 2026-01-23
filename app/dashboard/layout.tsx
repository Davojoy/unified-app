"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f6f8f8] text-slate-900 font-display">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col justify-between bg-white border-r border-gray-200 h-full p-6 z-20">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 px-2">
            <div className="flex items-center justify-center size-10 rounded-xl bg-[#13656c] text-white shadow-lg shadow-[#13656c]/30">
              <span className="material-symbols-outlined">
                account_balance_wallet
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">
                SimpliTax
              </h1>
              <p className="text-slate-500 text-xs font-medium">
                Small Business Suite
              </p>
            </div>
          </div>
          <nav className="flex flex-col gap-1">
          <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-2">
            Main Menu
          </p>
          <NavItem
            href="/dashboard"
            icon="dashboard"
            label="Dashboard"
            isActive={pathname === "/dashboard"}
          />
          <NavItem
            href="/dashboard/bank-upload"
            icon="account_balance"
            label="Bank Feeds"
            isActive={pathname.startsWith("/dashboard/bank-upload")}
          />
          <NavItem
            href="/dashboard/transactions"
            icon="receipt_long"
            label="Transactions"
            isActive={pathname.startsWith("/dashboard/transactions")}
          />
          <NavItem
            href="/dashboard/activity"
            icon="history"
            label="Activity Log"
            isActive={pathname.startsWith("/dashboard/activity")}
          />
           <NavItem
            href="/dashboard/calendar"
            icon="calendar_month"
            label="Tax Calendar"
            isActive={pathname.startsWith("/dashboard/calendar")}
          />
           <NavItem
            href="/dashboard/vault"
            icon="folder_open"
            label="Document Vault"
            isActive={pathname.startsWith("/dashboard/vault")}
          />
          <NavItem
            href="/dashboard/invoices"
            icon="receipt"
            label="Invoices"
            isActive={pathname.startsWith("/dashboard/invoices")}
          />
          <NavItem
            href="/dashboard/expenses"
            icon="payments"
            label="Expenses"
            isActive={pathname.startsWith("/dashboard/expenses")}
          />
          <NavItem
            href="/dashboard/payroll"
            icon="group"
            label="Payroll"
            isActive={pathname.startsWith("/dashboard/payroll")}
          />
          <NavItem
            href="/dashboard/tax"
            icon="receipt_long"
            label="Tax Filings"
            isActive={pathname.startsWith("/dashboard/tax")}
          />
          <NavItem
            href="/dashboard/ai-assistant"
            icon="smart_toy"
            label="Tax AI Assistant"
            isActive={pathname.startsWith("/dashboard/ai-assistant")}
          />
          <NavItem
            href="/dashboard/reports"
            icon="bar_chart"
            label="Reports"
            isActive={pathname.startsWith("/dashboard/reports")}
          />
          <NavItem
            href="/dashboard/help"
            icon="help"
            label="Help Center"
            isActive={pathname.startsWith("/dashboard/help")}
          />
          </nav>
        </div>
        <div className="flex items-center gap-3 px-3 py-3 border-t border-gray-200 pt-6">
          <div className="size-10 rounded-full bg-slate-200 bg-cover bg-center" style={{
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZYhRxTgQkWo83rCqJI1exaHTrSwzCUM4g8DuH_KapVghxShht9V2ZcShfolTfQj7qjgSnLmOdTix2DDi2c4c5GvijkF15EQEy1kdT3CuqqTc5M2dPmjAV9V3gX5PpnGQnNKmr9baRMjh5BAq7RvFrtqCcykRg3JK_Ua8UE-ENuSU85aYyfU6eTv5mKZhDuTSBRGSQvAfWwjU2NvOs2YGD05RP-z2kFZ_MbuEYdkQn2hOE0e7D9B58HF41VaEZvV9pCJVV2ocjCc5g")'
          }}></div>
          <div className="flex flex-col flex-1 overflow-hidden">
            <p className="text-slate-900 text-sm font-bold truncate">Lagos Ventures</p>
            <p className="text-slate-500 text-xs truncate">lagos@simplitax.ng</p>
          </div>
          <button className="text-slate-400 hover:text-[#13656c] transition-colors">
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

function NavItem({
  href,
  icon,
  label,
  isActive,
}: {
  href: string;
  icon: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
        isActive
          ? "bg-[#13656c]/10 text-[#13656c] font-bold"
          : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>
        {icon}
      </span>
      <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </Link>
  );
}
