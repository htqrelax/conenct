import { Download, Terminal } from 'lucide-react';

export default function ConfigView() {
  const yamlContent = `# 抖音矩阵全局配置
system:
  headless: false # 是否开启无头模式（调试时建议设为 false）
  timeout: 30000

accounts:
  - account_id: "douyin_tech_01"
    niche: "科技数码"
    proxy: "" # 若需隔离IP，可填入代理如 http://ip:port
  - account_id: "douyin_career_02"
    niche: "职场干货"
    proxy: ""

ai:
  openai_api_key: "sk-xxxxxx" # 用于自动生成文案和回复
  base_url: "https://api.openai.com/v1"
`;

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
           <h1 className="text-3xl font-light tracking-tight text-white mb-2">Configuration Export</h1>
           <p className="text-[var(--text-secondary)]">Export your generated YAML configs and runtime commands for your local Python script.</p>
        </div>
        <button className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
          <Download size={16} />
          Download config.yaml
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        <div className="glass-panel flex flex-col rounded-xl overflow-hidden">
          <div className="p-4 border-b border-[var(--border-color)] flex items-center gap-2 bg-[#0A0A0A]">
            <Terminal size={14} className="text-[var(--text-secondary)]" />
            <span className="text-sm font-mono text-[var(--text-secondary)]">config.yaml</span>
          </div>
          <div className="p-4 flex-1 bg-[#050505] overflow-auto">
            <pre className="text-sm font-mono text-emerald-400">
              <code>{yamlContent}</code>
            </pre>
          </div>
        </div>

        <div className="glass-panel rounded-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[var(--border-color)] bg-[#0A0A0A]">
            <h3 className="text-sm font-mono uppercase tracking-widest text-[var(--text-secondary)]">CLI Execution</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-[var(--text-secondary)] mb-2">1. Initialize locally</p>
              <div className="bg-[#050505] border border-[var(--border-color)] p-3 rounded font-mono text-xs text-blue-400">
                pip install -r requirements.txt<br/>
                playwright install chromium
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-[var(--text-secondary)] mb-2">2. Extract Cookies (Manual Scan)</p>
              <div className="bg-[#050505] border border-[var(--border-color)] p-3 rounded font-mono text-xs text-blue-400">
                python -c "from skills.account_manager import AccountManager; AccountManager().login_and_save_cookie('douyin_tech_01')"
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-[var(--text-secondary)] mb-2">3. Start the Automaker Engine</p>
              <div className="bg-[#050505] border border-[var(--border-color)] p-3 rounded font-mono text-xs text-emerald-400">
                python main.py
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
