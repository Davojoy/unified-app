export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark font-display antialiased text-text-main dark:text-white transition-colors duration-300">
      {/* Left Pane: Visual/Atmospheric */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-dark overflow-hidden group/image">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-in-out group-hover/image:scale-105"
          data-alt="Modern minimalist office space with large windows and indoor plants"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwn2lxmdFSQ924amfu1E1y-2nKgYVcmix-UBcQQIK7fjNNVqcqphITpmyJ3GXXu_0_WiVXD1mA711D1psm6hwO_KepQnoPvbEX_hgga8TRknwI1xHLTNP3s5YXmnA7IB3kEb0JaXEJ1EYwWoMwkT4RDwtci7U-85Gc10Ot3grdDZFEXJPJ098sN9lPz8ocXU3E87w1uBFTGICompEw_PUzr9Kc8a5r3B_8sVOOQl243yP6S85H-s3SG39zyq7cPkS3Dh9v-GgSprTj')",
          }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        {/* Content Overlay */}
        <div className="relative flex flex-col justify-end w-full h-full p-16 z-10">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-medium text-white border border-white/20">
              <span className="material-symbols-outlined text-[14px]">
                verified
              </span>
              Trusted by 500+ Businesses
            </span>
          </div>
          <blockquote className="max-w-md">
            <p className="text-2xl font-light text-white leading-relaxed italic mb-6">
              "Finally, a bookkeeping tool that understands the nuance of doing
              business in Lagos. It feels like clarity."
            </p>
            <footer className="flex items-center gap-4">
              <div className="h-px w-8 bg-primary"></div>
              <div className="text-sm text-white/90 font-display tracking-wider uppercase">
                Lekki Phase 1
              </div>
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Right Pane: Form */}
      <div className="flex w-full lg:w-1/2 flex-col bg-white dark:bg-background-dark relative overflow-y-auto">
        {/* Mobile Header/Logo Area */}
        <div className="flex justify-between items-center p-6 lg:p-12">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-3xl">
              account_balance_wallet
            </span>
          </div>
          <a
            className="text-sm font-display text-text-muted hover:text-primary transition-colors"
            href="#"
          >
            Need help?
          </a>
        </div>
        
        {/* Main Content Rendered Here */}
        {children}
        
      </div>
    </div>
  );
}
