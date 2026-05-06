import { useState } from 'react';
import { 
  Terminal, 
  LayoutDashboard, 
  Users, 
  Wand2, 
  UploadCloud, 
  BarChart, 
  Settings,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Placeholders for views
import DashboardView from './components/DashboardView';
import AccountManagerView from './components/AccountManagerView';
import ContentAIView from './components/ContentAIView';
import AutoPublisherView from './components/AutoPublisherView';
import ConfigView from './components/ConfigView';

type Tab = 'dashboard' | 'accounts' | 'content' | 'publisher' | 'analyzer' | 'config';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const navItems: { id: Tab; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'accounts', label: 'Account Manager', icon: Users },
    { id: 'content', label: 'Content AI', icon: Wand2 },
    { id: 'publisher', label: 'Auto Publisher', icon: UploadCloud },
    { id: 'analyzer', label: 'Data Analyzer', icon: BarChart },
    { id: 'config', label: 'Engine Config', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'accounts': return <AccountManagerView />;
      case 'content': return <ContentAIView />;
      case 'publisher': return <AutoPublisherView />;
      case 'config': return <ConfigView />;
      default: return <div className="p-8 text-[var(--text-secondary)] font-mono">Module '{activeTab}' is currently offline.</div>;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[var(--bg-color)] text-[var(--text-primary)] overflow-hidden technical-grid">
      
      {/* Sidebar */}
      <div className="w-64 glass-panel border-y-0 border-l-0 flex flex-col z-10">
        <div className="p-6 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="bg-[var(--accent-glow)] text-[var(--accent-color)] p-2 rounded-lg border border-[rgba(59,130,246,0.3)]">
              <Terminal size={20} />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight text-white">Douyin Matrix</h1>
              <p className="text-[10px] text-[var(--text-secondary)] font-mono uppercase tracking-widest mt-0.5">AutoEngine v1.0</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium ${
                  isActive 
                    ? 'bg-[var(--text-primary)] text-[var(--bg-color)]' 
                    : 'text-[var(--text-secondary)] hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-[var(--border-color)]">
          <a href="#" className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-white transition-colors">
            <Github size={14} />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 glass-panel border-x-0 border-t-0 flex items-center justify-between px-8 z-10">
          <h2 className="font-mono text-sm uppercase tracking-widest text-[var(--text-secondary)]">
            / {activeTab}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success-color)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success-color)]"></span>
              </span>
              <span className="text-xs font-mono text-[var(--text-secondary)] uppercase">Engine Online</span>
            </div>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 overflow-y-auto p-8 relative z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full max-w-6xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}
