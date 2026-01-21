export default function InvoicesPage() {
  return (
    <div className="flex flex-1 overflow-hidden h-full">
      {/* Left Pane: Input Workspace */}
      <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col bg-white dark:bg-background-card border-r border-neutral-light dark:border-white/10 h-full overflow-y-auto z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-8 pb-32 space-y-8">
          {/* Page Header */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-primary mb-1">
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              <span>Back to Dashboard</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-text-main dark:text-white">
              New VAT Invoice
            </h1>
            <p className="text-text-muted text-sm">
              Create a FIRS-compliant tax invoice for your client.
            </p>
          </div>
          {/* Section 1: Invoice Metadata */}
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted border-b border-neutral-light dark:border-white/10 pb-2">
              Invoice Metadata
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Invoice #
                </label>
                <input
                  className="w-full rounded border-gray-200 bg-neutral-light dark:bg-background-dark focus:bg-white dark:focus:bg-background-card focus:border-primary focus:ring-0 text-sm h-10 transition-colors"
                  placeholder="e.g. INV-001"
                  type="text"
                  defaultValue="INV-2023-001"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Issue Date
                </label>
                <input
                  className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10 text-text-main dark:text-white"
                  type="date"
                  defaultValue="2023-10-24"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Due Date
                </label>
                <input
                  className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10 text-text-main dark:text-white"
                  type="date"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Currency
                </label>
                <select className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10">
                  <option selected>NGN (₦)</option>
                  <option>USD ($)</option>
                </select>
              </div>
            </div>
          </section>
          {/* Section 2: Client Details */}
          <section className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted border-b border-neutral-light dark:border-white/10 pb-2">
              Client Details
            </h3>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Client Company Name
                </label>
                <input
                  className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10 placeholder:text-text-muted"
                  placeholder="Enter business name"
                  type="text"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-text-main dark:text-white">
                    TIN (Tax ID)
                  </label>
                  <input
                    className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10 placeholder:text-text-muted"
                    placeholder="00-000000-0"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-text-main dark:text-white">
                    Email Address
                  </label>
                  <input
                    className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm h-10 placeholder:text-text-muted"
                    placeholder="finance@client.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-text-main dark:text-white">
                  Billing Address
                </label>
                <textarea
                  className="w-full rounded border-gray-200 bg-white dark:bg-background-dark focus:border-primary focus:ring-0 text-sm p-3 resize-none h-20 placeholder:text-text-muted"
                  placeholder="Street address, City, State"
                ></textarea>
              </div>
            </div>
          </section>
          {/* Section 3: Line Items */}
          <section className="space-y-4">
            <div className="flex justify-between items-end border-b border-neutral-light dark:border-white/10 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Line Items
              </h3>
              <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded">
                Auto-calculating VAT (7.5%)
              </span>
            </div>
            {/* Item Row 1 */}
            <div className="group bg-neutral-light dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-transparent hover:border-neutral-light dark:hover:border-white/10 rounded p-3 transition-all duration-200 shadow-sm hover:shadow-md">
              <div className="flex gap-3 mb-3">
                <div className="flex-1">
                  <label className="text-xs font-medium text-text-muted mb-1 block">
                    Description
                  </label>
                  <input
                    className="w-full bg-white dark:bg-background-dark rounded border-gray-200 focus:border-primary focus:ring-0 text-sm px-2 py-1.5 h-9"
                    placeholder="Item description"
                    type="text"
                    defaultValue="Q4 Financial Audit Services"
                  />
                </div>
              </div>
              <div className="flex gap-3 items-end">
                <div className="w-20">
                  <label className="text-xs font-medium text-text-muted mb-1 block">
                    Qty
                  </label>
                  <input
                    className="w-full bg-white dark:bg-background-dark rounded border-gray-200 focus:border-primary focus:ring-0 text-sm px-2 py-1.5 h-9 text-right"
                    placeholder="0"
                    type="number"
                    defaultValue="1"
                  />
                </div>
                <div className="w-32">
                  <label className="text-xs font-medium text-text-muted mb-1 block">
                    Price (₦)
                  </label>
                  <input
                    className="w-full bg-white dark:bg-background-dark rounded border-gray-200 focus:border-primary focus:ring-0 text-sm px-2 py-1.5 h-9 text-right"
                    placeholder="0.00"
                    type="number"
                    defaultValue="450000"
                  />
                </div>
                <div className="flex-1 text-right pb-2">
                  <p className="text-xs text-text-muted">Total</p>
                  <p className="text-sm font-bold text-text-main dark:text-white">
                    ₦450,000.00
                  </p>
                </div>
                <button className="text-text-muted hover:text-red-500 pb-1.5 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-hover transition-colors px-1 py-2">
              <span className="material-symbols-outlined text-[18px]">
                add_circle
              </span>
              Add Line Item
            </button>
          </section>
        </div>
        {/* Sticky Action Footer (Left Pane) */}
        <div className="sticky bottom-0 bg-white dark:bg-background-card border-t border-neutral-light dark:border-white/10 p-6 mt-auto z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 h-12 rounded border border-gray-300 dark:border-gray-600 text-text-main dark:text-white font-bold text-sm hover:bg-neutral-light dark:hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-[20px]">
                download
              </span>
              Download PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 h-12 rounded bg-primary text-white font-bold text-sm hover:bg-primary-hover shadow-lg shadow-primary/30 transition-all">
              <span className="material-symbols-outlined text-[20px]">
                send
              </span>
              Send Invoice
            </button>
          </div>
        </div>
      </div>
      {/* Right Pane: Live Document Preview */}
      <div className="hidden lg:flex flex-1 bg-[#f2f4f3] dark:bg-background-dark items-center justify-center p-8 overflow-y-auto relative">
        <div className="absolute top-6 right-6 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-background-card border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs font-semibold text-text-muted shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Live Preview
          </span>
        </div>
        {/* The A4 Paper */}
        <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-black p-[15mm] md:p-[20mm] shadow-lg rounded-sm flex flex-col relative scale-[0.8] xl:scale-[0.85] origin-center transform-gpu transition-transform duration-300">
          {/* Invoice Header */}
          <div className="flex justify-between items-start mb-12 border-b-2 border-primary pb-8">
            <div className="w-1/2">
              {/* Company Logo Placeholder */}
              <div className="flex items-center gap-2 mb-4 text-primary">
                <span className="material-symbols-outlined text-[32px]">
                  account_balance_wallet
                </span>
                <span className="font-extrabold text-2xl tracking-tight text-[#121714]">
                  BookKeep NG
                </span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p className="font-bold text-[#121714]">
                  BookKeep Nigeria Ltd.
                </p>
                <p>12 Adeola Odeku Street</p>
                <p>Victoria Island, Lagos</p>
                <p>Nigeria</p>
                <p className="mt-2 text-xs font-medium bg-gray-100 inline-block px-1.5 py-0.5 rounded text-gray-500">
                  TIN: 12-345678-9
                </p>
              </div>
            </div>
            <div className="text-right">
              <h1 className="text-4xl font-bold text-[#121714] tracking-tight mb-1">
                TAX INVOICE
              </h1>
              <p className="text-gray-400 text-sm font-medium tracking-wide">
                ORIGINAL
              </p>
              <div className="mt-6 flex flex-col items-end gap-1">
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-500 font-medium">Invoice No:</span>
                  <span className="font-bold text-[#121714]">INV-2023-001</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-500 font-medium">Date:</span>
                  <span className="font-bold text-[#121714]">Oct 24, 2023</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-500 font-medium">Due Date:</span>
                  <span className="font-bold text-[#121714]">Nov 07, 2023</span>
                </div>
              </div>
            </div>
          </div>
          {/* Bill To */}
          <div className="mb-12 flex justify-between">
            <div className="w-1/2 pr-8">
              <p className="text-xs uppercase font-bold text-gray-400 mb-2 tracking-wider">
                Bill To
              </p>
              <h3 className="text-lg font-bold text-[#121714] mb-1">
                Globex Corporation West Africa
              </h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Plot 45, Trans Amadi Industrial Layout</p>
                <p>Port Harcourt, Rivers State</p>
                <p className="mt-2 text-xs font-medium border border-gray-200 inline-block px-1.5 py-0.5 rounded text-gray-500">
                  TIN: 98-765432-1
                </p>
              </div>
            </div>
          </div>
          {/* Line Items Table */}
          <div className="flex-1 mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left font-bold text-gray-500 py-3 uppercase text-xs tracking-wider w-[50%]">
                    Description
                  </th>
                  <th className="text-center font-bold text-gray-500 py-3 uppercase text-xs tracking-wider w-[15%]">
                    Qty
                  </th>
                  <th className="text-right font-bold text-gray-500 py-3 uppercase text-xs tracking-wider w-[15%]">
                    Rate
                  </th>
                  <th className="text-right font-bold text-gray-500 py-3 uppercase text-xs tracking-wider w-[20%]">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {/* Row 1 */}
                <tr className="group">
                  <td className="py-4 text-[#121714] font-medium align-top">
                    Q4 Financial Audit Services
                    <span className="block text-xs text-gray-400 mt-0.5 font-normal">
                      Professional services rendered for Q4 2023.
                    </span>
                  </td>
                  <td className="py-4 text-center text-gray-600 align-top">
                    1
                  </td>
                  <td className="py-4 text-right text-gray-600 align-top">
                    450,000.00
                  </td>
                  <td className="py-4 text-right text-[#121714] font-bold align-top">
                    450,000.00
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="group">
                  <td className="py-4 text-[#121714] font-medium align-top">
                    Tax Advisory Consultation
                    <span className="block text-xs text-gray-400 mt-0.5 font-normal">
                      Hourly consultation rate.
                    </span>
                  </td>
                  <td className="py-4 text-center text-gray-600 align-top">
                    4
                  </td>
                  <td className="py-4 text-right text-gray-600 align-top">
                    25,000.00
                  </td>
                  <td className="py-4 text-right text-[#121714] font-bold align-top">
                    100,000.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Totals Section */}
          <div className="flex justify-end mb-16">
            <div className="w-1/2 space-y-3">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>550,000.00</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 border-b border-dashed border-gray-200 pb-3">
                <span>VAT (7.5%)</span>
                <span>41,250.00</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="font-bold text-lg text-[#121714]">
                  Total Amount Due
                </span>
                <span className="font-extrabold text-2xl text-primary">
                  ₦591,250.00
                </span>
              </div>
            </div>
          </div>
          {/* Footer / Bank Details */}
          <div className="mt-auto border-t-4 border-gray-100 pt-6">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                  Payment Details
                </p>
                <div className="flex gap-8 text-sm text-gray-700">
                  <div>
                    <p className="text-gray-500 text-xs">Bank Name</p>
                    <p className="font-bold">Guaranty Trust Bank</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Account Name</p>
                    <p className="font-bold">BookKeep Nigeria Ltd</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Account Number</p>
                    <p className="font-bold font-mono tracking-wide">
                      0123456789
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className="h-16 w-16 bg-white ml-auto mb-2"
                  data-alt="QR Code for payment verification"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC1z8MIHlTO62olsTjVvkiljlj_08jRh5KGGC1PADD7mM1S2MSf5k2DeLsoYWIUKiAJwIMGlvEizLOIn3uM0S5HHtGOjGSyIOx7vaGPJUoxnovTDuIa_eJcQ8gslAb8G863WzQ6IsS3waajsPfyJy98ZOrnvxEHcRLtCZTZQLdfFPvJskDwx1xD6RUrGEt5ver0Xzm_6T15x-PEc-aMLWJ5Fr19zZv2T3I70A1ZVjOYjrPQLJaU4vzj3TmOY9ikzzmw5tuIOUlQnEqE')",
                    backgroundSize: "cover",
                  }}
                ></div>
                <p className="text-[10px] text-gray-400 max-w-[200px]">
                  Scan to verify this invoice on the FIRS portal.
                </p>
              </div>
            </div>
            <p className="text-center text-xs text-gray-400 mt-8">
              Thank you for your business.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
