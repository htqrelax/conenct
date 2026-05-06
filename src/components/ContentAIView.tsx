import { useState } from 'react';
import { Sparkles, Image as ImageIcon, FileText, Check } from 'lucide-react';

export default function ContentAIView() {
  const [topic, setTopic] = useState('');
  const [niche, setNiche] = useState('Tech Details');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | {
    title: string;
    description: string;
    tags: string[];
  }>(null);

  const handleGenerate = () => {
    if (!topic) return;
    setLoading(true);
    // Simulate generation
    setTimeout(() => {
      setResult({
        title: `This ${topic} changes everything you know about ${niche} \uD83E\uDD2F`,
        description: `I spent 12 hours testing the ultimate ${topic}. The results? Unbelievable. Drop a like if you want part 2! \uD83D\uDCA5`,
        tags: ['#'+niche.replace(/\s+/g, ''), '#' + topic.replace(/\s+/g, ''), '#viral', '#trending']
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-white mb-2">Content AI</h1>
        <p className="text-[var(--text-secondary)]">Generate optimized titles, descriptions, and hashtags using GPT-4-o.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Editor */}
        <div className="glass-panel rounded-xl p-6 flex flex-col gap-6">
          <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)] border-b border-[var(--border-color)] pb-3">Prompt Config</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[var(--text-secondary)] mb-2 uppercase">Video Niche</label>
              <select 
                value={niche}
                onChange={e => setNiche(e.target.value)}
                className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--accent-color)] transition-colors"
               >
                <option value="Tech Details">Tech Details</option>
                <option value="Programming">Programming</option>
                <option value="Career Advice">Career Advice</option>
                <option value="Personal Finance">Personal Finance</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-[var(--text-secondary)] mb-2 uppercase">Core Topic</label>
              <input 
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="e.g. New M4 Macbook Pro"
                className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[var(--accent-color)] transition-colors text-white"
              />
            </div>
            
            <button 
              onClick={handleGenerate}
              disabled={loading || !topic}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
                loading || !topic 
                ? 'bg-[var(--border-color)] text-[var(--text-secondary)] cursor-not-allowed'
                : 'bg-[var(--accent-color)] text-white hover:bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
              }`}
            >
              <Sparkles size={16} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Generating...' : 'Generate Metadata'}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="glass-panel rounded-xl flex flex-col">
          <div className="p-4 border-b border-[var(--border-color)] flex items-center gap-2">
             <FileText size={16} className="text-[var(--text-secondary)]" />
             <span className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)]">Generated Output</span>
          </div>
          
          <div className="p-6 flex-1 bg-[rgba(0,0,0,0.2)]">
            {result ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono text-[var(--text-secondary)] mb-2 uppercase">Viral Title</h4>
                  <p className="text-lg font-medium text-white">{result.title}</p>
                </div>
                <div>
                  <h4 className="text-xs font-mono text-[var(--text-secondary)] mb-2 uppercase">Interaction Description</h4>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed bg-[rgba(255,255,255,0.05)] p-4 rounded-lg border border-[var(--border-color)]">
                    {result.description}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-mono text-[var(--text-secondary)] mb-2 uppercase">Hashtags</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map(tag => (
                      <span key={tag} className="text-xs text-[var(--accent-color)] bg-[var(--accent-glow)] px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button className="flex items-center gap-2 text-xs font-medium text-[var(--success-color)] bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                     <Check size={14} />
                     Saved to Pool
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-[var(--text-secondary)] opacity-50 space-y-4">
                <ImageIcon size={48} strokeWidth={1} />
                <p className="text-sm">Metadata output will appear here.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
