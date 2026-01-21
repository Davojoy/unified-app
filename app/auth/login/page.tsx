import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col justify-center px-6 py-8 lg:px-24 max-w-2xl mx-auto w-full">
      {/* Heading */}
      <div className="flex flex-col gap-3 mb-10">
        <h1 className="text-text-main dark:text-white text-4xl lg:text-5xl font-black leading-tight tracking-[-0.02em]">
          Welcome back.
        </h1>
        <p className="text-text-muted dark:text-neutral-400 text-lg font-normal leading-relaxed">
          Log in to manage your finances.
        </p>
      </div>
      {/* Form */}
      <form className="flex flex-col gap-5 w-full">
        {/* Email Field */}
        <div className="flex flex-col gap-2">
          <label
            className="text-text-main dark:text-neutral-200 text-sm font-medium"
            htmlFor="email"
          >
            Email Address
          </label>
          <div className="relative group">
            <input
              className="w-full rounded-lg border border-neutral-light dark:border-neutral-700 bg-white dark:bg-background-card px-4 h-14 text-base text-text-main dark:text-white placeholder:text-text-muted dark:placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200 shadow-sm"
              id="email"
              placeholder="name@company.com"
              type="email"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">mail</span>
            </div>
          </div>
        </div>
        {/* Password Field */}
        <div className="flex flex-col gap-2">
          <label
            className="text-text-main dark:text-neutral-200 text-sm font-medium"
            htmlFor="password"
          >
            Password
          </label>
          <div className="relative group">
            <input
              className="w-full rounded-lg border border-neutral-light dark:border-neutral-700 bg-white dark:bg-background-card px-4 h-14 text-base text-text-main dark:text-white placeholder:text-text-muted dark:placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200 shadow-sm"
              id="password"
              placeholder="••••••••"
              type="password"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">lock</span>
            </div>
          </div>
        </div>
        
        {/* Forgot Password */}
        <div className="flex justify-end">
            <Link href="#" className="text-sm text-primary hover:underline">Forgot Password?</Link>
        </div>

        {/* Submit Button */}
        <button
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 text-white hover:bg-primary-hover active:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20 group"
          type="button"
        >
          <span className="text-base font-bold tracking-wide">
            Log In
          </span>
          <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </button>
      </form>
      {/* Footer / Signup Link */}
      <div className="mt-8 flex items-center justify-center gap-2">
        <p className="text-sm text-text-muted dark:text-neutral-400">
          Don't have an account?
        </p>
        <Link
          className="text-sm font-bold text-text-main dark:text-white hover:text-primary dark:hover:text-primary transition-colors underline decoration-2 decoration-transparent hover:decoration-primary underline-offset-4"
          href="/auth/signup"
        >
          Create Account
        </Link>
      </div>
    </div>
  );
}
