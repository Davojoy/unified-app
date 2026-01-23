"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Implement actual logout logic here
    router.push("/auth/login");
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-main text-text-main font-display">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-shrink-0 border-r border-gray-100 bg-white flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-primary shadow-lg shadow-primary/20 text-white">
              <span className="material-symbols-outlined text-[20px]">
                account_balance_wallet
              </span>
            </div>
            <div>
              <h1 className="text-slate-900 text-lg font-bold leading-none tracking-tight">
                Bookkeep NG
              </h1>
              <p className="text-slate-500 text-xs mt-0.5">
                Premium Accounting
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-1">
          <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 mt-4">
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
            href="/dashboard/audit"
            icon="verified_user"
            label="Audit & Compliance"
            isActive={pathname.startsWith("/dashboard/audit")}
          />
           <NavItem
            href="/dashboard/news"
            icon="newspaper"
            label="News & Updates"
            isActive={pathname.startsWith("/dashboard/news")}
          />
          <NavItem
            href="/dashboard/notifications"
            icon="notifications"
            label="Notifications"
            isActive={pathname.startsWith("/dashboard/notifications")}
            badge="3"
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
            href="/dashboard/team"
            icon="group"
            label="Team Management"
            isActive={pathname.startsWith("/dashboard/team")}
          />
          <NavItem
            href="/dashboard/referrals"
            icon="redeem"
            label="Referrals"
            isActive={pathname.startsWith("/dashboard/referrals")}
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
        </div>
        <div className="p-4 border-t border-gray-100">
           <NavItem
            href="/dashboard/billing"
            icon="credit_card"
            label="Subscription"
            isActive={pathname.startsWith("/dashboard/billing")}
          />
          <NavItem
            href="/dashboard/settings"
            icon="settings"
            label="Settings"
            isActive={pathname.startsWith("/dashboard/settings")}
          />
          
          <div className="relative mt-2" ref={profileRef}>
            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
                <div className="px-4 py-3 border-b border-gray-50">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Signed in as</p>
                  <p className="text-sm font-bold text-slate-900">john@lagosventures.com</p>
                </div>
                <div className="py-1">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                    <span className="material-symbols-outlined text-lg">sync_alt</span>
                    Switch Business
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                    <span className="material-symbols-outlined text-lg">security</span>
                    Security Settings
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                    <span className="material-symbols-outlined text-lg">help_center</span>
                    Support Docs
                  </button>
                </div>
                <div className="border-t border-gray-50 mt-1 pt-1">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">logout</span>
                    Log Out
                  </button>
                </div>
              </div>
            )}

            <div 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`flex items-center gap-3 px-3 py-2 rounded cursor-pointer transition-all group ${isProfileOpen ? 'bg-slate-50 ring-1 ring-primary/10' : 'hover:bg-slate-50'}`}
            >
              <div
                className={`w-8 h-8 rounded-full bg-slate-200 border-2 shadow-sm bg-cover bg-center transition-all ${isProfileOpen ? 'border-primary' : 'border-white group-hover:border-primary/50'}`}
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4TLBWSsWjwemGlYsjsMjnU6N2eX5rM0wI8V4JpF4NvxQwOae9pOiSuwLnTjHnGoKzzTGKo3nCOtcKCZoqUbode9Y583wIrGHTFTJKO7hJPLDjrWTi6k8VbvtgjNtSDBm1FaUBfmYq2nlgKikFvHB5egCe0wEDewnhD6X2jeZgIHYy-t_LnYEomNeLGJVu7JoLOCJXi-XkQU8tbjOZdGk2CECbMQ_cf1i0zW2em8urpLEWyiLBRC9RCMb9sRlOxU31FL-AJW_Kmjzb")',
                }}
              ></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  Lagos Ventures
                </p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">Pro Plan</p>
              </div>
              <span className={`material-symbols-outlined text-slate-400 text-[20px] transition-all ${isProfileOpen ? 'rotate-180 text-primary' : 'group-hover:text-primary'}`}>
                expand_more
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                 <span className="material-symbols-outlined text-slate-900">menu</span>
            </button>
            <span className="text-slate-900 font-bold">Bookkeep NG</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-600"></div>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:px-12 scroll-smooth bg-gray-50/50">
             <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
                {children}
             </div>
        </div>
      </main>
    </div>
  );
}


function NavItem({
  href,
  icon,
  label,
  isActive,
  badge,
}: {
  href: string;
  icon: string;
  label: string;
  isActive: boolean;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all group ${
        isActive
          ? "bg-primary text-white shadow-lg shadow-primary/20"
          : "hover:bg-gray-50 text-slate-500 hover:text-primary transition-colors"
      }`}
    >
      <span
        className={`material-symbols-outlined ${
          isActive ? "filled-icon text-white" : "text-slate-400 group-hover:text-primary transition-colors"
        }`}
      >
        {icon}
      </span>
      <span className={`text-sm font-bold flex-1 ${isActive ? "text-white" : ""}`}>{label}</span>
      {badge && (
        <span className={`size-5 rounded-full text-[10px] font-black flex items-center justify-center ${isActive ? "bg-white text-primary" : "bg-rose-500 text-white animate-pulse"}`}>
            {badge}
        </span>
      )}
    </Link>
  );
}
