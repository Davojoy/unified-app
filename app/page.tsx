import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex flex-col w-full min-h-screen font-display">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-light bg-white/90 backdrop-blur-md">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="size-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">
                  account_balance_wallet
                </span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-text-main">
                KoboKeep
              </h2>
            </div>
            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8">
              <Link
                href="#"
                className="text-sm font-semibold text-text-main hover:text-primary transition-colors"
              >
                Features
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-text-main hover:text-primary transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-text-main hover:text-primary transition-colors"
              >
                Resources
              </Link>
            </nav>
            {/* CTA */}
            <div className="flex items-center gap-4">
              <Link
                href="/auth/login"
                className="hidden sm:block text-sm font-bold text-text-main hover:text-primary transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/auth/signup"
                className="flex items-center justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-all shadow-glow"
              >
                Start Your Free Trial
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-12 lg:pt-24 lg:pb-20 overflow-hidden">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-light border border-slate-200 mb-8 animate-fade-in-up">
            <span className="size-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-bold text-text-muted uppercase tracking-wide">
              New: One-click FIRS Integration
            </span>
          </div>
          {/* Headline */}
          <h1 className="max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-main leading-[1.1] mb-6">
            Bookkeeping &amp; Tax Filing, <br className="hidden sm:block" />
            <span className="text-primary">Simplified for Nigerian Businesses</span>
          </h1>
          {/* Subheadline */}
          <p className="max-w-2xl text-lg sm:text-xl text-text-muted mb-10 leading-relaxed">
            Automate your finances, sync with local banks, stay compliant with
            FIRS, and focus on growth. No accounting degree required.
          </p>
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
            <Link
              href="/auth/signup"
              className="w-full sm:w-auto flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 text-white text-base font-bold transition-all shadow-glow hover:-translate-y-0.5"
            >
              Start Your Free Trial
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center rounded-lg h-12 px-8 bg-white border border-slate-200 text-text-main hover:bg-neutral-light text-base font-bold transition-all hover:-translate-y-0.5">
              <span className="material-symbols-outlined mr-2 text-xl">
                play_circle
              </span>
              Watch Demo
            </button>
          </div>
          {/* Laptop Mockup */}
          <div className="relative w-full max-w-5xl mx-auto group perspective-1000">
            {/* Decorative glow behind */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-blue-500/10 to-primary/20 rounded-[2rem] blur-3xl opacity-40 -z-10"></div>
            {/* Frame */}
            <div className="relative bg-[#111] rounded-[1rem] sm:rounded-[1.5rem] p-1.5 sm:p-3 shadow-2xl ring-1 ring-white/10">
              {/* Camera Dot */}
              <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#333] rounded-full z-20"></div>
              {/* Screen Content */}
              <div className="relative bg-white rounded-lg sm:rounded-xl overflow-hidden aspect-[16/10] w-full border border-slate-100">
                {/* Dashboard Image Placeholder */}
                <div
                  className="absolute inset-0 bg-cover bg-top transition-transform duration-700 hover:scale-[1.01]"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCgy6z5NKOFhTwJCVz1RsGnYbrI7T7FQgfq5_58itEZ6vLoRwIon-YzzhQK9sxvfTSat5olne2RJcmXscAtVatvPfgnAKHwBgni0wdnXaN2RC6QV2z1_Vu3aCZnbU0h4E7r6wr7HFwuY7dHHM9rnaECSoBFkKf_XcGtDpZRACJ-I2KaRuaWfN8CxDMCcQwAcP_LjoU467fmmur_LXk-Nj9YOwlc3aT186P9zTukvp2-nyw_TpfO8BFMkqwgVTn32BJbtfbYG60aYIBo')",
                  }}
                >
                  {/* Overlay for better contrast if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
                </div>
                {/* Floating UI Elements for specific context */}
                <div
                  className="absolute top-8 left-8 bg-white/95 backdrop-blur shadow-lg rounded-lg p-3 border border-slate-100 hidden md:block animate-bounce-slow"
                  style={{ animationDuration: "3s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-1.5 rounded-md">
                      <span className="material-symbols-outlined text-green-600 text-sm">
                        check_circle
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                        Tax Status
                      </div>
                      <div className="text-sm font-bold text-slate-800">
                        FIRS Compliant
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute bottom-8 right-8 bg-white/95 backdrop-blur shadow-lg rounded-lg p-3 border border-slate-100 hidden md:block animate-bounce-slow"
                  style={{ animationDuration: "4s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-1.5 rounded-md">
                      <span className="material-symbols-outlined text-blue-600 text-sm">
                        account_balance
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                        Bank Sync
                      </div>
                      <div className="text-sm font-bold text-slate-800">
                        GTBank Connected
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Laptop Base (Subtle) */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[110%] h-4 bg-gradient-to-b from-gray-200 to-transparent opacity-20 blur-md -z-10"></div>
          </div>
        </div>
      </section>

      {/* Social Proof / Trusted By */}
      <section className="border-y border-neutral-light bg-neutral-light/30 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-text-muted mb-6">
            TRUSTED BY 500+ NIGERIAN FOUNDERS
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logo Placeholders */}
            <div className="text-xl font-bold font-display text-slate-800 flex items-center gap-1">
              <div className="size-6 bg-slate-800 rounded-sm"></div> Paystack
            </div>
            <div className="text-xl font-bold font-display text-slate-800 flex items-center gap-1">
              <div className="size-6 bg-slate-800 rounded-full"></div> Flutterwave
            </div>
            <div className="text-xl font-bold font-display text-slate-800 flex items-center gap-1">
              <div className="w-6 h-6 border-4 border-slate-800 rounded-full"></div>{" "}
              PiggyVest
            </div>
            <div className="text-xl font-bold font-display text-slate-800 flex items-center gap-1">
              <div className="size-6 bg-slate-800 skew-x-12"></div> Kuda
            </div>
            <div className="text-xl font-bold font-display text-slate-800 flex items-center gap-1">
              <span className="material-symbols-outlined">bolt</span> Eden Life
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
            {/* Left: Sticky Header */}
            <div className="md:w-1/3 md:sticky md:top-32 h-fit">
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-main mb-6 leading-tight">
                Everything you need to run your business
              </h2>
              <p className="text-lg text-text-muted mb-8 leading-relaxed">
                Powerful tools designed specifically for the Nigerian market. From
                Lagos to Abuja, we handle the boring stuff so you can scale.
              </p>
              <Link
                href="#"
                className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all group"
              >
                Explore all features
                <span className="material-symbols-outlined ml-1 text-lg group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
            {/* Right: Cards Grid */}
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="p-8 rounded-2xl bg-white border border-neutral-light shadow-soft hover:shadow-medium transition-shadow duration-300 group">
                <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    cloud_upload
                  </span>
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">
                  Bank Uploads
                </h3>
                <p className="text-text-muted leading-relaxed">
                  Seamlessly sync with GTBank, Zenith, Access Bank and 15+ other
                  local banks. Track every kobo automatically.
                </p>
              </div>
              {/* Card 2 */}
              <div className="p-8 rounded-2xl bg-white border border-neutral-light shadow-soft hover:shadow-medium transition-shadow duration-300 group">
                <div className="size-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    description
                  </span>
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">
                  Automated Tax Reports
                </h3>
                <p className="text-text-muted leading-relaxed">
                  Generate VAT and CIT reports instantly. Download FIRS-ready
                  documents with a single click.
                </p>
              </div>
              {/* Card 3 */}
              <div className="p-8 rounded-2xl bg-white border border-neutral-light shadow-soft hover:shadow-medium transition-shadow duration-300 group">
                <div className="size-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    support_agent
                  </span>
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">
                  Expert Support
                </h3>
                <p className="text-text-muted leading-relaxed">
                  Chat with certified chartered accountants whenever you need help
                  tailored to Nigerian tax laws.
                </p>
              </div>
              {/* Card 4 */}
              <div className="p-8 rounded-2xl bg-white border border-neutral-light shadow-soft hover:shadow-medium transition-shadow duration-300 group">
                <div className="size-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    receipt_long
                  </span>
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">
                  Invoicing &amp; Payments
                </h3>
                <p className="text-text-muted leading-relaxed">
                  Create professional Naira invoices and accept payments
                  directly via bank transfer or card.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-text-main text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute top-0 right-0 p-20 opacity-10">
          <span className="material-symbols-outlined text-[300px] rotate-12">
            account_balance_wallet
          </span>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Ready to simplify your finances?
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Join over 500 small businesses in Lagos, Abuja, and Port Harcourt
            who trust us with their books.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/auth/signup"
              className="flex items-center justify-center rounded-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white text-lg font-bold transition-all shadow-glow hover:-translate-y-1"
            >
              Start Your Free Trial
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center rounded-lg h-14 px-8 bg-transparent border border-white/20 hover:bg-white/10 text-white text-lg font-bold transition-all hover:-translate-y-1"
            >
              Contact Sales
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            No credit card required for 14-day trial.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-light pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="size-6 flex items-center justify-center rounded bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-sm">
                    account_balance_wallet
                  </span>
                </div>
                <span className="text-lg font-extrabold text-text-main">
                  KoboKeep
                </span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed max-w-xs mb-6">
                The #1 bookkeeping and tax compliance software for
                forward-thinking Nigerian businesses. Built with ❤️ in Lagos.
              </p>
              <div className="flex gap-4">
                <Link href="#" className="text-text-muted hover:text-primary transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </Link>
                <Link href="#" className="text-text-muted hover:text-primary transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      clipRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.373c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      fillRule="evenodd"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-text-main mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-text-muted">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Bookkeeping
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Tax Filing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Invoicing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-text-main mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-text-muted">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-text-main mb-4">Resources</h4>
              <ul className="space-y-3 text-sm text-text-muted">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Tax Calculator
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-text-muted">
              © 2024 KoboKeep. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-text-muted">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
