"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle the signup logic here (auth, database, etc.)
    router.push("/onboarding/business");
  };

  return (
    <div className="flex flex-1 flex-col justify-center px-6 py-8 lg:px-24 max-w-2xl mx-auto w-full">
      {/* Heading */}
      <div className="flex flex-col gap-3 mb-10">
        <h1 className="text-text-main dark:text-white text-4xl lg:text-5xl font-black leading-tight tracking-[-0.02em]">
          Start your journey.
        </h1>
        <p className="text-text-muted dark:text-neutral-400 text-lg font-normal leading-relaxed">
          Premium bookkeeping for the modern Nigerian enterprise.
        </p>
      </div>
      {/* Form */}
      <form className="flex flex-col gap-5 w-full" onSubmit={handleSignup}>
        {/* Business Name Field */}
        <div className="flex flex-col gap-2">
          <label
            className="text-text-main dark:text-neutral-200 text-sm font-medium"
            htmlFor="business_name"
          >
            Business Name
          </label>
          <div className="relative group">
            <input
              className="w-full rounded-lg border border-neutral-light dark:border-neutral-700 bg-white dark:bg-background-card px-4 h-14 text-base text-text-main dark:text-white placeholder:text-text-muted dark:placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all duration-200 shadow-sm"
              id="business_name"
              placeholder="e.g. Lagos Ventures Ltd"
              type="text"
              required
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">store</span>
            </div>
          </div>
        </div>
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
              required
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
              required
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined">lock</span>
            </div>
          </div>
        </div>
        {/* Submit Button */}
        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 text-white hover:bg-primary-hover active:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20 group"
          type="submit"
        >
          <span className="text-base font-bold tracking-wide">
            Create Account
          </span>
          <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </button>
      </form>
      {/* Footer / Login Link */}
      <div className="mt-8 flex items-center justify-center gap-2">
        <p className="text-sm text-text-muted dark:text-neutral-400">
          Already have an account?
        </p>
        <Link
          className="text-sm font-bold text-text-main dark:text-white hover:text-primary dark:hover:text-primary transition-colors underline decoration-2 decoration-transparent hover:decoration-primary underline-offset-4"
          href="/auth/login"
        >
          Log in
        </Link>
      </div>
      {/* Terms */}
      <div className="mt-auto pt-12 pb-6">
        <p className="text-xs text-center text-text-muted dark:text-neutral-600">
          By creating an account, you agree to our{" "}
          <Link className="underline hover:text-primary" href="#">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link className="underline hover:text-primary" href="#">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

