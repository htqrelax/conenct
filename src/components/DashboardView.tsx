import { Activity, PlaySquare, Eye, TrendingUp } from 'lucide-react';

export default function DashboardView() {
  const stats = [
    { label: 'Active Accounts', value: '12', icon: Activity, trend: '+2 this week' },
    { label: 'Videos Published', value: '1,048', icon: PlaySquare, trend: '+14 today' },
    { label: 'Total Views', value: '4.2M', icon: Eye, trend: '+120K this week' },
    { label: 'Engagement Rate', value: '8.4%', icon: TrendingUp, trend: '+0.5% today' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-white mb-2">Engine Overview</h1>
        <p className="text-[var(--text-secondary)]">Real-time status of your Douyin matrix operations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-panel p-6 rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-[rgba(255,255,255,0.05)] rounded-lg">
                  <Icon size={20} className="text-[var(--text-secondary)]" />
                </div>
                <span className="text-xs font-mono text-[var(--success-color)]">{stat.trend}</span>
              </div>
              <div>
                <div className="text-3xl font-light text-white mb-1">{stat.value}</div>
                <div className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl p-6 lg:col-span-2 space-y-4">
           <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)] border-b border-[var(--border-color)] pb-3">Recent Executions</h3>
           
           <div className="space-y-0">
             <div className="data-row hover:bg-transparent !border-b-0 opacity-50">
               <div className="col-header">Task</div>
               <div className="col-header">Account</div>
               <div className="col-header">Status</div>
               <div className="col-header text-right">Time</div>
             </div>
             
             {[
               { id: 'T-842', task: 'Auto Publish', acc: 'douyin_01', status: 'Success', time: '10 mins ago' },
               { id: 'T-841', task: 'Generate Script', acc: 'douyin_02', status: 'Success', time: '15 mins ago' },
               { id: 'T-840', task: 'Scrape Metrics', acc: 'douyin_01', status: 'Running', time: '22 mins ago', active: true },
               { id: 'T-839', task: 'Login Update', acc: 'douyin_04', status: 'Failed', time: '1 hour ago', error: true },
             ].map((row, i) => (
               <div key={i} className="data-row">
                 <div className="data-value flex items-center gap-3">
                   <span className="text-[10px] bg-[rgba(255,255,255,0.1)] px-2 py-1 rounded text-[var(--text-secondary)]">{row.id}</span>
                   {row.task}
                 </div>
                 <div className="data-value flex items-center">{row.acc}</div>
                 <div className="data-value flex items-center">
                   <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs ${
                     row.active ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                     row.error ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                     'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                   }`}>
                     {row.active && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 animate-pulse"></span>}
                     {row.status}
                   </span>
                 </div>
                 <div className="data-value flex items-center justify-end text-[var(--text-secondary)]">{row.time}</div>
               </div>
             ))}
           </div>
        </div>

        <div className="glass-panel rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)] border-b border-[var(--border-color)] pb-3">System Health</h3>
          <div className="space-y-6 pt-2">
             <div>
               <div className="flex justify-between text-xs mb-2">
                 <span className="font-mono text-[var(--text-secondary)]">PROXY ROTATOR</span>
                 <span className="text-emerald-400">Stable</span>
               </div>
               <div className="h-1.5 bg-[var(--border-color)] rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[95%]"></div>
               </div>
             </div>
             
             <div>
               <div className="flex justify-between text-xs mb-2">
                 <span className="font-mono text-[var(--text-secondary)]">OPENAI API QUOTA</span>
                 <span className="text-yellow-400">82%</span>
               </div>
               <div className="h-1.5 bg-[var(--border-color)] rounded-full overflow-hidden">
                 <div className="h-full bg-yellow-500 w-[82%]"></div>
               </div>
             </div>

             <div>
               <div className="flex justify-between text-xs mb-2">
                 <span className="font-mono text-[var(--text-secondary)]">PLAYWRIGHT ENGINE</span>
                 <span className="text-emerald-400">Idle</span>
               </div>
               <div className="h-1.5 bg-[var(--border-color)] rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[10%]"></div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
