"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Helper to determine step status
  const getStepStatus = (path: string, stepIndex: number) => {
    const currentPath = pathname;
    const paths = ["/onboarding/business", "/onboarding/financial", "/onboarding/verification"];
    const currentIndex = paths.indexOf(currentPath);
    
    if (currentIndex > stepIndex) return "completed";
    if (currentIndex === stepIndex) return "active";
    return "inactive";
  };

  const steps = [
    { label: "Account", icon: "person" },
    { label: "Business", icon: "business" },
    { label: "Financial", icon: "account_balance" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col font-display transition-colors">
      {/* Header */}
      <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-text-main dark:text-white">Bookkeep NG</h2>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-sm font-semibold text-text-main dark:text-gray-200">
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-start pt-8 pb-12 px-4 sm:px-6">
        {/* Stepper */}
        <div className="w-full max-w-2xl mb-10">
          <div className="relative flex items-center justify-between w-full px-4">
            {/* Background Line */}
            <div className="absolute left-10 right-10 top-1/2 transform -translate-y-1/2 h-0.5 bg-gray-200 dark:bg-gray-800 -z-0"></div>
            
            {steps.map((step, index) => {
               const status = getStepStatus(pathname, index);
               return (
                 <div key={index} className="relative z-10 flex flex-col items-center gap-2 bg-gray-50 dark:bg-gray-950 px-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      status === 'completed' ? 'bg-primary text-white shadow-lg' :
                      status === 'active' ? 'bg-primary text-white ring-4 ring-primary/20 shadow-lg shadow-primary/20' :
                      'bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                    }`}>
                      {status === 'completed' ? (
                        <span className="material-symbols-outlined text-lg font-bold">check</span>
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </div>
                    <span className={`text-xs font-bold ${status === 'inactive' ? 'text-gray-400 dark:text-gray-600' : 'text-primary'}`}>
                      {step.label}
                    </span>
                 </div>
               );
            })}
          </div>
        </div>

        {/* Page Content */}
        {children}

        {/* Bottom Help Link */}
        <div className="mt-8 text-center">
          <a className="text-sm text-text-secondary hover:text-primary dark:text-gray-500 dark:hover:text-primary transition-colors flex items-center justify-center gap-1" href="#">
            <span className="material-symbols-outlined text-[16px]">help</span>
            Need help with setup?
          </a>
        </div>
      </main>

      {/* Trust Indicator */}
      <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-4 text-center">
          <div className="flex items-center justify-center gap-2 opacity-50">
             <span className="material-symbols-outlined text-sm">lock</span>
             <p className="text-[10px] font-bold uppercase tracking-widest text-text-secondary dark:text-gray-400">
               Secure 256-bit SSL Encryption
             </p>
          </div>
      </div>
    </div>
  );
}
