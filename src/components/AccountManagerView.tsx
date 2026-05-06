import { Fingerprint, Globe, Shield, MoreVertical, Plus } from 'lucide-react';

export default function AccountManagerView() {
  const accounts = [
    { id: 'douyin_tech_01', niche: 'Tech & Gadgets', status: 'Cookie Valid', proxy: 'US-West-1', lastActive: '10m ago' },
    { id: 'douyin_career_02', niche: 'Career Advice', status: 'Cookie Valid', proxy: 'SG-Central', lastActive: '2h ago' },
    { id: 'douyin_finance_03', niche: 'Personal Finance', status: 'Cookie Expired', proxy: 'HK-East', lastActive: '3d ago' },
    { id: 'douyin_coding_04', niche: 'Programming', status: 'Cookie Valid', proxy: 'US-East-2', lastActive: '5m ago' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white mb-2">Account Manager</h1>
          <p className="text-[var(--text-secondary)]">Manage browser contexts, cookies, and proxy routing to prevent bans.</p>
        </div>
        <button className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
          <Plus size={16} />
          Add Account
        </button>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 p-4 border-b border-[var(--border-color)] bg-[rgba(255,255,255,0.02)]">
          <div className="col-header border-none pb-0">Account ID</div>
          <div className="col-header border-none pb-0">Niche</div>
          <div className="col-header border-none pb-0">Proxy Region</div>
          <div className="col-header border-none pb-0">Auth Status</div>
          <div className="col-header border-none pb-0 text-right">Actions</div>
        </div>

        <div className="divide-y divide-[var(--border-color)]">
          {accounts.map((acc) => (
            <div key={acc.id} className="grid grid-cols-5 p-4 items-center hover:bg-[rgba(255,255,255,0.02)] transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[rgba(255,255,255,0.05)] rounded-lg text-[var(--accent-color)] border border-[rgba(255,255,255,0.05)]">
                  <Fingerprint size={16} />
                </div>
                <span className="font-mono text-sm">{acc.id}</span>
              </div>
              
              <div className="text-sm text-[var(--text-secondary)]">
                {acc.niche}
              </div>

              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <Globe size={14} className="opacity-50" />
                <span className="font-mono text-xs">{acc.proxy}</span>
              </div>

              <div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border ${
                  acc.status === 'Cookie Valid' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-red-500/10 text-red-400 border-red-500/20'
                }`}>
                  <Shield size={12} />
                  {acc.status}
                </span>
              </div>

              <div className="flex items-center justify-end gap-2">
                {acc.status === 'Cookie Expired' && (
                  <button className="text-xs bg-white text-black px-3 py-1 rounded hover:bg-gray-200 transition-colors">
                    Re-Login Map
                  </button>
                )}
                <button className="p-2 text-[var(--text-secondary)] hover:text-white transition-colors">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
