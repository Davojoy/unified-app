"use client";

import React, { useState } from "react";

export default function TeamManagementPage() {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-full relative">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main dark:text-white">Team & Accountant Access</h1>
          <p className="text-text-secondary dark:text-gray-400 max-w-lg">
            Manage permissions and grant secure access to your team or external accountants.
          </p>
        </div>
        <button 
          onClick={() => setIsInviteModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="material-symbols-outlined text-[20px]">person_add</span>
          Invite New User
        </button>
      </div>

      {/* Security Badge */}
      <div className="flex items-center gap-2 mb-6 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/10 px-3 py-1.5 rounded-full w-fit border border-emerald-100 dark:border-emerald-900/20">
        <span className="material-symbols-outlined text-[16px]">lock</span>
        Secure Encrypted Access
      </div>

      {/* Team List Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-border-light dark:border-gray-800 shadow-xl shadow-black/5 overflow-hidden">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-gray-50 dark:bg-gray-800/50 border-b border-border-light dark:border-gray-800">
          <div className="col-span-5 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">User Details</div>
          <div className="col-span-3 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Role</div>
          <div className="col-span-2 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest">Status</div>
          <div className="col-span-2 text-[10px] font-bold text-text-secondary dark:text-gray-500 uppercase tracking-widest text-right">Actions</div>
        </div>

        {/* List Content */}
        <div className="divide-y divide-border-light dark:divide-gray-800">
          <TeamMemberRow 
            name="Amara Okeke" 
            email="amara@cpa.ng" 
            role="Primary Accountant" 
            roleType="ACCOUNTANT" 
            status="Active" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuARbCiGVdGbAl1zpyy_yGaYdwFI0bh_paFamI44d_Ay1xjXzVZkNTPg0AD-jz7IDHsmhk2-E2xM53ONVYyb76cqYBgGj8mqNCkZe_jKs29yVbuhP4pk59XvAWl9MHvNbehTdRQEWkFQRsKdnEIXW9po0MDUHcBjshRpUyGsHewvi5jsU2-IBwGIODDWl0Ovr-QPhCC2oLytwEcnFH_slPMM5ZaJhVuoKu4Ao8xclQoBKaAbWQnEGdSNyUA4C20E3siVhzxgnHTAca9Z"
          />
          <TeamMemberRow 
            name="Tunde Bakare" 
            email="tunde@biz.com" 
            role="Bookkeeper" 
            roleType="BOOKKEEPER" 
            status="Active" 
            initials="TB"
          />
          <TeamMemberRow 
            name="Chioma Ade" 
            email="audit@firm.com" 
            role="Viewer" 
            roleType="VIEWER" 
            status="Pending" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAdsScxJeBIfwhXear8tnr1s54Slu-c1Hj1DxfSlsQcP_ajaa61MjSp7v7yp4AELKPMwVNuYbpLbjSeLGLUS2Z8cHFdKufeBxG3ow5EJRWUQLjV14TLsWiGJgHBVHFyUgk8cDknK3k92pbNmedCUEM-idJC69YhdZKolKoxaSL_B5_B3b_qhKiSA7Itt8y-vKYJsDwbb5s1iSJ4Ph47-0JaUK--P1FHVSYkzQp-KfGWfFtZqaSHViJyPpCBt1HBOWcY7URGQIOq52bf"
          />
        </div>

        {/* Footer Hint */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/30 border-t border-border-light dark:border-gray-800 text-center">
          <p className="text-xs text-text-secondary dark:text-gray-500">Need to add more people? Your plan supports up to 5 collaborators.</p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="p-6 rounded-2xl bg-gray-900 border border-white/5 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[120px]">security</span>
          </div>
          <h3 className="font-bold text-lg mb-2 relative z-10">Activity Logs</h3>
          <p className="text-sm text-gray-400 mb-4 relative z-10 max-w-[80%]">Track who viewed or edited your financial records in real-time. Full audit trails available.</p>
          <a className="inline-flex items-center text-sm font-bold text-primary hover:underline relative z-10" href="/dashboard/activity">
            View Audit Log <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
          </a>
        </div>
        <div className="p-6 rounded-2xl border border-border-light dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-xl transition-shadow group">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-primary">
              <span className="material-symbols-outlined text-[24px]">contact_support</span>
            </div>
            <div>
              <h3 className="font-bold text-text-main dark:text-white text-lg mb-1">Need help?</h3>
              <p className="text-sm text-text-secondary dark:text-gray-400 mb-3">Not sure about permission levels? Check our guide on roles.</p>
              <a className="text-sm font-bold text-text-secondary dark:text-gray-400 hover:text-primary transition-colors flex items-center gap-1" href="/dashboard/help">
                Read Documentation
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-border-light dark:border-gray-800">
              <div className="px-8 pt-8 pb-4 flex justify-between items-start">
                <div>
                   <h2 className="text-2xl font-bold text-text-main dark:text-white leading-tight">Invite Team Member</h2>
                   <p className="text-text-secondary dark:text-gray-400 mt-1.5 text-sm font-medium">Grant access to your bookkeeping workspace.</p>
                </div>
                <button 
                  onClick={() => setIsInviteModalOpen(false)}
                  className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-secondary dark:text-gray-400 hover:text-text-main dark:hover:text-white"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="px-8 py-4 space-y-6 max-h-[60vh] overflow-y-auto overflow-x-hidden custom-scrollbar">
                <div>
                  <label className="block text-sm font-bold text-text-main dark:text-gray-200 mb-2">Email Address</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary dark:text-gray-500">mail</span>
                    <input 
                      type="email" 
                      placeholder="colleague@business.com"
                      className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-gray-700 rounded-xl text-text-main dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                   <h3 className="text-sm font-bold text-text-main dark:text-gray-200 mb-1">Select Role</h3>
                   <RoleOption 
                    id="accountant" 
                    title="Accountant" 
                    desc="Full access to books & tax filing capabilities." 
                    selected 
                   />
                   <RoleOption 
                    id="bookkeeper" 
                    title="Bookkeeper" 
                    desc="Can categorize & upload. No filing permissions." 
                   />
                   <RoleOption 
                    id="viewer" 
                    title="Viewer" 
                    desc="Read-only access to dashboard and reports." 
                   />
                </div>

                <div className="space-y-4 pt-2">
                   <h3 className="text-sm font-bold text-text-main dark:text-gray-200">Granular Permissions</h3>
                   <div className="space-y-1">
                      <PermissionItem icon="analytics" label="View Financial Reports" defaultChecked />
                      <PermissionItem icon="category" label="Categorize Transactions" defaultChecked />
                      <PermissionItem icon="upload_file" label="Upload Statements" />
                      <PermissionItem icon="gavel" label="File Taxes" defaultChecked />
                   </div>
                </div>
              </div>

              <div className="p-8 border-t border-border-light dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex justify-end gap-3 shrink-0">
                 <button 
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-6 py-3 rounded-xl text-text-main dark:text-gray-300 font-bold text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                 >
                    Cancel
                 </button>
                 <button className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    Send Invitation
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}

function TeamMemberRow({ name, email, role, roleType, status, img, initials }: any) {
  const isAccountant = roleType === 'ACCOUNTANT';
  const isBookkeeper = roleType === 'BOOKKEEPER';
  const isPending = status === 'Pending';

  return (
    <div className="group md:grid md:grid-cols-12 md:gap-4 md:items-center p-6 md:px-8 md:py-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
      <div className="col-span-5 flex items-center gap-4 mb-4 md:mb-0">
        <div className="relative">
          {img ? (
            <div 
              className="size-10 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm"
              style={{ backgroundImage: `url(${img})` }}
            />
          ) : (
            <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 font-bold text-xs flex items-center justify-center border-2 border-white dark:border-gray-700 shadow-sm">
              {initials}
            </div>
          )}
          {!isPending && <div className="absolute -bottom-0.5 -right-0.5 size-3 bg-emerald-500 border-2 border-white dark:border-gray-900 rounded-full"></div>}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">{name}</span>
          <span className="text-xs text-text-secondary dark:text-gray-500 font-medium">{email}</span>
        </div>
      </div>
      <div className="col-span-3 mb-2 md:mb-0 flex items-center">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${
          isAccountant ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800/50 text-purple-700 dark:text-purple-400' :
          isBookkeeper ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/50 text-blue-700 dark:text-blue-400' :
          'bg-gray-100 dark:bg-gray-800 border-border-light dark:border-gray-700 text-text-secondary dark:text-gray-400'
        }`}>
          <span className="material-symbols-outlined text-[14px]">
            {isAccountant ? 'verified_user' : isBookkeeper ? 'calculate' : 'visibility'}
          </span>
          {role}
        </div>
      </div>
      <div className="col-span-2 mb-4 md:mb-0 flex items-center">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${isPending ? 'bg-amber-400' : 'bg-emerald-500'}`}></span>
          <span className="text-xs font-bold text-text-secondary dark:text-gray-400">{status}</span>
        </div>
      </div>
      <div className="col-span-2 flex items-center md:justify-end gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
        <button className="text-[10px] font-black text-primary hover:underline underline-offset-4 tracking-wider uppercase">Manage</button>
        <div className="h-4 w-px bg-border-light dark:bg-gray-800"></div>
        <button className="p-1.5 text-text-secondary dark:text-gray-500 hover:text-rose-500 transition-colors">
          <span className="material-symbols-outlined text-[18px]">
            {isPending ? 'close' : 'block'}
          </span>
        </button>
      </div>
    </div>
  );
}

function RoleOption({ id, title, desc, selected }: any) {
  return (
    <label className="relative block cursor-pointer group">
      <input type="radio" name="role" className="peer sr-only" defaultChecked={selected} />
      <div className="flex items-start gap-4 p-4 rounded-2xl border border-border-light dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-primary/40 transition-all peer-checked:border-primary peer-checked:bg-primary/[0.03] dark:peer-checked:bg-primary/[0.05]">
        <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-border-light dark:border-gray-600 bg-white dark:bg-transparent peer-checked:border-primary peer-checked:border-[6px] transition-all shrink-0"></div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <p className="font-bold text-text-main dark:text-white text-sm">{title}</p>
            <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest bg-primary/10 text-primary hidden peer-checked:block">Active</span>
          </div>
          <p className="text-xs text-text-secondary dark:text-gray-400 font-medium leading-relaxed">{desc}</p>
        </div>
      </div>
    </label>
  );
}

function PermissionItem({ icon, label, defaultChecked }: any) {
  return (
    <div className="flex items-center justify-between py-2.5 px-3 group hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-xl transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-text-secondary dark:text-gray-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[18px]">{icon}</span>
        </div>
        <span className="text-xs font-bold text-text-main dark:text-gray-300">{label}</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
        <div className="w-9 h-5 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
      </label>
    </div>
  );
}
