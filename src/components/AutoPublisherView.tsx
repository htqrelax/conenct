import { Play, Pause, FastForward, Clock } from 'lucide-react';

export default function AutoPublisherView() {
  const queue = [
    { id: '1', account: 'douyin_tech_01', video: 'Macbook_Review.mp4', status: 'Publishing', progress: 45 },
    { id: '2', account: 'douyin_career_02', video: 'Interview_Tips.mp4', status: 'Queued', time: '10:00 AM' },
    { id: '3', account: 'douyin_finance_03', video: 'Stock_Analysis.mp4', status: 'Queued', time: '14:30 PM' },
    { id: '4', account: 'douyin_coding_04', video: 'React_Hooks.mp4', status: 'Queued', time: '18:00 PM' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white mb-2">Auto Publisher</h1>
          <p className="text-[var(--text-secondary)]">Playwright orchestration engine for video uploads.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] border border-[var(--border-color)] px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
            <Pause size={16} />
            Pause Engine
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 glass-panel rounded-xl overflow-hidden p-6 space-y-6">
           <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)] border-b border-[var(--border-color)] pb-3">Publish Queue</h3>
           
           <div className="space-y-3">
             {queue.map((item, i) => (
               <div key={item.id} className="bg-[rgba(255,255,255,0.02)] border border-[var(--border-color)] rounded-lg p-4 flex flex-col gap-3 transition-colors hover:bg-[rgba(255,255,255,0.04)]">
                 <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.status === 'Publishing' ? 'bg-blue-500/10 text-blue-400' : 'bg-[var(--border-color)] text-[var(--text-secondary)]'}`}>
                         {item.status === 'Publishing' ? <FastForward size={16} className="animate-pulse" /> : <Clock size={16} />}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-white">{item.video}</h4>
                        <p className="text-xs text-[var(--text-secondary)]">{item.account}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {item.status === 'Publishing' ? (
                        <span className="text-xs font-mono text-blue-400">Uploading...</span>
                      ) : (
                        <span className="text-xs font-mono text-[var(--text-secondary)]">Scheduled for {item.time}</span>
                      )}
                    </div>
                 </div>

                 {item.status === 'Publishing' && (
                   <div className="h-1 bg-[var(--border-color)] rounded-full overflow-hidden">
                     <div 
                       className="h-full bg-blue-500 transition-all duration-1000 ease-linear" 
                       style={{ width: `${item.progress}%` }}
                     ></div>
                   </div>
                 )}
               </div>
             ))}
           </div>
        </div>

        <div className="glass-panel rounded-xl p-6 space-y-6">
          <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)] border-b border-[var(--border-color)] pb-3">Engine Controls</h3>
          
          <div className="flex flex-col gap-4">
             <button className="bg-[var(--accent-color)] text-white p-4 rounded-xl flex flex-col items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:bg-blue-600 transition-colors">
               <Play size={24} />
               <span className="font-medium">Force Trigger Run</span>
             </button>
             
             <div className="bg-[rgba(255,255,255,0.02)] border border-[var(--border-color)] rounded-xl p-4 text-sm text-[var(--text-secondary)] space-y-2">
               <p className="font-mono text-xs mb-2 uppercase">Engine Config</p>
               <div className="flex justify-between">
                 <span>Concurrency</span>
                 <span className="text-white">1 Chrome Instance</span>
               </div>
               <div className="flex justify-between">
                 <span>Headless Mode</span>
                 <span className="text-white">False</span>
               </div>
               <div className="flex justify-between">
                 <span>Interval</span>
                 <span className="text-white">30s (Anti-Ban)</span>
               </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
