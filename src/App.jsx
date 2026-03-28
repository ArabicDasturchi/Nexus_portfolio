import React, { useState, useEffect } from 'react';
import {
  Zap,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  Search,
  ChevronRight,
  TrendingUp,
  Clock,
  Briefcase,
  Check,
  X,
  CreditCard,
  Target,
  Layers,
  LogOut,
  Mail,
  Lock,
  Plus,
  Activity,
  Cpu,
  Globe,
  Database,
  Terminal,
  ChevronDown,
  Twitter,
  Github,
  Linkedin,
  ArrowUpRight,
  Monitor,
  Cloud,
  Layers as LayersIcon,
  MessageSquare,
  HelpCircle,
  Play,
  Quote,
  CheckCircle2,
  FileText,
  PieChart,
  Network,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';

// --- Atomic Components ---

const GlassCard = ({ children, className = "", ...props }) => (
  <motion.div
    className={`glass-card ${className}`}
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    {...props}
  >
    {children}
  </motion.div>
);

const SectionHeader = ({ title, subtitle, center = true }) => (
  <div className={`${center ? 'text-center' : ''} mb-12`}>
    <h2 className="hero-title mb-4" style={{ fontSize: '3.5rem' }}>{title}</h2>
    <p className="hero-desc">{subtitle}</p>
  </div>
);

// --- Navigation ---

const Navbar = ({ isLoggedIn, onAuth, onLogout }) => (
  <header className="navbar">
    <div className="container w-full flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
        <div style={{ width: 40, height: 40, background: 'var(--accent-gradient)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(0, 212, 255, 0.3)' }}>
          <Zap size={24} color="white" fill="white" />
        </div>
        <span className="text-2xl font-bold tracking-tight">NexusAI</span>
      </div>

      <nav className="hidden lg:flex items-center gap-12 flex-1 justify-center">
        <a href="#features" className="nav-link">Features</a>
        <a href="#enterprise" className="nav-link">Enterprise</a>
        <a href="#pricing" className="nav-link">Pricing</a>
        <a href="#docs" className="nav-link">Resources</a>
      </nav>

      <div className="flex items-center gap-6">
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <button onClick={onLogout} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>Logout</button>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>H</div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button onClick={onAuth} className="nav-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Login</button>
            <button onClick={onAuth} className="btn-primary" style={{ padding: '12px 28px' }}>Get Started</button>
          </div>
        )}
      </div>
    </div>
  </header>
);

// --- Dashboard ---

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'Overview', icon: LayoutDashboard },
    { id: 'Analytics', icon: TrendingUp },
    { id: 'Workflows', icon: Briefcase },
    { id: 'Infrastructure', icon: Globe },
    { id: 'System', icon: Settings }
  ];

  const handleTab = (id) => {
    setLoading(true);
    setActiveTab(id);
    const toastId = toast.loading(`Routing to ${id}...`);
    setTimeout(() => { setLoading(false); toast.dismiss(toastId); }, 600);
  };

  return (
    <div className="flex" style={{ backgroundColor: '#020617' }}>
      <aside className="sidebar">
        <div className="flex items-center gap-3 mb-12 px-4">
          <Zap size={32} className="text-[#00d4ff]" />
          <span className="text-xl font-bold tracking-tight">NexusAI</span>
        </div>

        <nav className="flex flex-col gap-2">
          {tabs.map(tab => (
            <div
              key={tab.id}
              onClick={() => handleTab(tab.id)}
              className={`sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
            >
              <tab.icon size={20} />
              <span>{tab.id}</span>
            </div>
          ))}
        </nav>

        <div className="mt-auto px-4">
          <div className="glass-card p-6 border-none" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="text-xs text-slate-500 mb-2 uppercase font-bold tracking-wider">Protocol</div>
            <div className="text-sm font-bold mb-4">Node v2.5 Stable</div>
            <button className="btn-primary w-full py-2 text-xs" style={{ justifyContent: 'center' }}>Upgrade Support</button>
          </div>
          <button onClick={onLogout} className="sidebar-item mt-6 w-full text-slate-500 hover:text-red-400">
            <LogOut size={18} />
            <span>Terminate Session</span>
          </button>
        </div>
      </aside>

      <main className="dashboard-main flex-1">
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <div className="glass-card px-4 py-2 flex items-center gap-3" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
              <Search size={18} className="text-slate-500" />
              <input type="text" placeholder="Search resources..." className="input-field" style={{ border: 'none', width: '240px', background: 'transparent', padding: 0 }} />
            </div>
            <div className="relative glass-card p-2.5 cursor-pointer">
              <Bell size={20} className="text-slate-400" />
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 12, border: '2px solid rgba(255,255,255,0.05)', background: 'var(--accent-gradient)' }}></div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-8">
              <div className="grid-4">
                {[1, 2, 3, 4].map(i => <div key={i} className="skeleton" style={{ height: 140 }} />)}
              </div>
              <div className="skeleton" style={{ height: 400 }} />
            </motion.div>
          ) : (
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              {activeTab === 'Overview' && <OverviewView />}
              {activeTab === 'Analytics' && <AnalyticsView />}
              {activeTab === 'Workflows' && <WorkflowsView />}
              {activeTab === 'Infrastructure' && <InfrastructureView />}
              {activeTab === 'System' && <SystemView />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const OverviewView = () => (
  <div className="flex flex-col gap-10">
    <div className="grid-4">
      {[
        { l: 'Node Health', v: '99.99%', c: '+0.01%', i: Activity },
        { l: 'System Yield', v: '14.2 TB/s', c: '+12%', i: TrendingUp },
        { l: 'Core Latency', v: '8.4 ms', c: '-2ms', i: Zap },
        { l: 'Active Hubs', v: '4,520', c: '+12', i: Globe }
      ].map((stat, i) => (
        <GlassCard key={i} className="p-8">
          <div className="text-xs text-slate-500 mb-4 font-bold uppercase tracking-wider">{stat.l}</div>
          <div className="flex justify-between items-end">
            <div className="text-3xl font-bold tracking-tight">{stat.v}</div>
            <div className="text-xs font-bold" style={{ color: stat.c.startsWith('+') ? '#4ade80' : stat.c.startsWith('-') ? '#4ade80' : '#f87171' }}>{stat.c}</div>
          </div>
          <div className="mt-6 flex gap-2">
            <div className="flex-1 skeleton" style={{ height: 4 }}>
              <div style={{ width: '80%', height: '100%', background: 'var(--primary)' }} />
            </div>
          </div>
        </GlassCard>
      ))}
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: 32 }}>
      <GlassCard className="p-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold">Active Cluster Status</h3>
          <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>Provision New Hub</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Identifier</th>
              <th>Status</th>
              <th>Neural Load</th>
              <th>Region</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'Hub-Alpha', st: 'Optimal', load: 85, reg: 'US-EAST' },
              { id: 'Hub-Delta', st: 'Optimal', load: 12, reg: 'EU-CENTRAL' },
              { id: 'Hub-Omega', st: 'Scaling', load: 94, reg: 'AP-SOUTH' }
            ].map((r, i) => (
              <tr key={i}>
                <td className="font-bold flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: r.st === 'Optimal' ? '#4ade80' : '#fbbf24' }}></div> {r.id}</td>
                <td><span className="badge" style={{ backgroundColor: r.st === 'Optimal' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(251, 191, 36, 0.1)', color: r.st === 'Optimal' ? '#4ade80' : '#fbbf24' }}>{r.st}</span></td>
                <td><div className="skeleton" style={{ height: 6, width: 120 }}><div style={{ width: `${r.load}%`, height: '100%', background: 'var(--accent-gradient)' }} /></div></td>
                <td className="text-slate-500 font-medium">{r.reg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <div className="flex flex-col gap-8">
        <GlassCard className="p-8">
          <h3 className="text-lg font-bold mb-6">Quick Actions</h3>
          <div className="flex flex-col gap-3">
            <button className="btn-secondary w-full" style={{ justifyContent: 'flex-start', padding: '16px' }}><Plus size={18} className="mr-3" /> Initialize Automation</button>
            <button className="btn-secondary w-full" style={{ justifyContent: 'flex-start', padding: '16px' }}><Cpu size={18} className="mr-3" /> Scale GPU Clusters</button>
            <button className="btn-secondary w-full" style={{ justifyContent: 'flex-start', padding: '16px' }}><Database size={18} className="mr-3" /> Shard Transaction DB</button>
          </div>
        </GlassCard>

        <GlassCard className="p-8">
          <h3 className="text-lg font-bold mb-4">Security Integrity</h3>
          <div className="flex items-center gap-6">
            <div style={{ width: 80, height: 80, borderRadius: '50%', border: '8px solid rgba(74, 222, 128, 0.1)', borderTopColor: '#4ade80', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontBold: true }}>98%</div>
            <div>
              <div className="font-bold">System Protected</div>
              <div className="text-xs text-slate-500 mt-1">Zk-Proof status: NOMINAL</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  </div>
);

const AnalyticsView = () => (
  <GlassCard className="p-10">
    <div className="mb-10">
      <h3 className="text-xl font-bold">Throughput Analytics</h3>
      <p className="text-slate-500 text-sm mt-1">Real-time neural packet decomposition monitoring</p>
    </div>
    <div style={{ height: 360, width: '100%', position: 'relative' }}>
      <svg viewBox="0 0 1000 300" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5 }}
          d="M0,280 Q200,140 400,220 T800,80 T1000,100 L1000,300 L0,300 Z"
          fill="url(#chartGrad)"
          stroke="var(--primary)"
          strokeWidth="3"
        />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          d="M0,250 Q250,180 500,200 T750,140 T1000,160"
          fill="none"
          stroke="var(--secondary)"
          strokeWidth="2"
          strokeDasharray="8 6"
          opacity="0.4"
        />
      </svg>
    </div>
  </GlassCard>
);

const WorkflowsView = () => (
  <div className="flex flex-col gap-8">
    <div className="flex justify-between items-center bg-glass p-6 rounded-2xl border border-white/5">
      <div>
        <h3 className="text-xl font-bold">Orchestration Canvas</h3>
        <p className="text-slate-500 text-sm">Design and deploy autonomous agent threads.</p>
      </div>
      <div className="flex gap-4">
        <button className="btn-secondary">Import Manifest</button>
        <button className="btn-primary"><Plus size={18} /> New Workflow</button>
      </div>
    </div>
    <div className="grid-3">
      {[
        { name: 'Supply Optimizer v4', status: 'Running', nodes: 12, time: '2.4s' },
        { name: 'Customer Pulse Bot', status: 'Idle', nodes: 5, time: '0.8s' },
        { name: 'Threat Detection Mesh', status: 'Running', nodes: 48, time: '14.2s' }
      ].map((w, i) => (
        <GlassCard key={i} className="p-8">
          <div className="flex justify-between mb-6">
            <div className="p-3 bg-white/5 rounded-xl"><Briefcase size={20} className="text-primary" /></div>
            <span className={`badge ${w.status === 'Running' ? 'bg-green-500/10 text-green-400' : 'bg-slate-500/10 text-slate-400'}`}>{w.status}</span>
          </div>
          <h4 className="text-lg font-bold mb-2">{w.name}</h4>
          <div className="flex flex-col gap-4 mt-8 pt-6 border-t border-white/5">
            <div className="flex justify-between text-xs"> <span className="text-slate-500">Active Nodes</span> <span className="font-bold">{w.nodes}</span> </div>
            <div className="flex justify-between text-xs"> <span className="text-slate-500">Inference Time</span> <span className="font-bold">{w.time}</span> </div>
          </div>
          <button className="btn-secondary w-full mt-8 py-2 text-xs">Open Designer</button>
        </GlassCard>
      ))}
    </div>
    <GlassCard className="p-20 text-center border-dashed border-2 flex flex-col items-center gap-6 opacity-40">
      <Plus size={48} className="text-slate-500" />
      <div>
        <div className="font-bold text-lg text-slate-400">Add New Orchestration</div>
        <p className="text-sm text-slate-600">Connect a model or repository to begin.</p>
      </div>
    </GlassCard>
  </div>
);

const InfrastructureView = () => (
  <div className="flex flex-col gap-10">
    <div className="grid-3">
      {[{ l: 'Cluster Usage', v: '64%', i: Cpu }, { l: 'Disk Space', v: '18.4 TB', i: Database }, { l: 'Network In/Out', v: '1.2 GB/s', i: Globe }].map((s, i) => (
        <GlassCard key={i} className="p-8">
          <div className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wider">{s.l}</div>
          <div className="flex items-center gap-4"> <s.i size={20} className="text-primary" /> <div className="text-2xl font-bold">{s.v}</div> </div>
        </GlassCard>
      ))}
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 32 }}>
      <GlassCard className="p-8">
        <h3 className="text-xl font-bold mb-10">Neural Hub Distribution</h3>
        <div className="relative h-[400px] w-full bg-white/[0.02] rounded-3xl overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, var(--primary) 2px, transparent 0)', backgroundSize: '20px 20px' }}></div>
          <div className="relative flex flex-col items-center gap-12">
            <div className="flex justify-center gap-20">
              <div className="w-20 h-20 rounded-full border-4 border-primary flex items-center justify-center animate-pulse"><Cpu /></div>
              <div className="w-20 h-20 rounded-full border-4 border-secondary flex items-center justify-center"><Monitor /></div>
            </div>
            <div className="text-sm font-bold text-slate-500">Live Infrastructure Visualizer</div>
          </div>
          <div className="absolute top-10 right-10 flex flex-col gap-4">
            {['US-EAST: Latency 8ms', 'EU-WEST: Latency 14ms', 'AP-SOUTH: Latency 22ms'].map(l => (
              <div key={l} className="text-[10px] font-bold bg-black/40 px-3 py-1 rounded-full border border-white/10">{l}</div>
            ))}
          </div>
        </div>
      </GlassCard>
      <GlassCard className="p-8 flex flex-col gap-6">
        <h3 className="text-lg font-bold">Node Health Stats</h3>
        <div className="flex-1 space-y-6">
          {[{ n: 'Alpha-01', h: 90 }, { n: 'Alpha-02', h: 42 }, { n: 'Beta-01', h: 98 }, { n: 'Delta-Mesh', h: 75 }].map(n => (
            <div key={n.n}>
              <div className="flex justify-between text-xs mb-2"> <span className="font-bold">{n.n}</span> <span className={n.h < 50 ? 'text-red-400' : 'text-green-400'}>{n.h}% Energy</span> </div>
              <div className="skeleton" style={{ height: 6 }}> <div style={{ width: `${n.h}%`, height: '100%', background: n.h < 50 ? '#f87171' : 'var(--primary)' }} /> </div>
            </div>
          ))}
        </div>
        <button className="btn-secondary w-full py-4">Full Health Audit</button>
      </GlassCard>
    </div>
  </div>
);

const SystemView = () => (
  <div className="flex flex-col gap-8">
    <div className="grid-3">
      <GlassCard className="p-8"> <h4 className="text-xs text-slate-500 uppercase font-bold mb-4">Kernel Version</h4> <div className="text-xl font-bold">NexusAI-OS v2.5.42</div> </GlassCard>
      <GlassCard className="p-8"> <h4 className="text-xs text-slate-500 uppercase font-bold mb-4">Security Protocol</h4> <div className="text-xl font-bold">Zk-TLS Active</div> </GlassCard>
      <GlassCard className="p-8"> <h4 className="text-xs text-slate-500 uppercase font-bold mb-4">API Uptime</h4> <div className="text-xl font-bold">99.9999%</div> </GlassCard>
    </div>
    <GlassCard className="p-8" style={{ background: '#01040a', border: '1px solid #111' }}>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3"> <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div> <h3 className="text-lg font-bold font-mono">system_logs.sh</h3> </div>
        <button className="text-xs font-mono text-slate-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer">Export Log</button>
      </div>
      <div className="font-mono text-sm space-y-3 opacity-60 overflow-y-auto max-h-[400px] p-4 bg-black/40 rounded-xl" style={{ border: '1px solid #111' }}>
        {[
          '[01:14:22] - Initializing neural shard US-EAST-1...',
          '[01:14:23] - Synchronizing cluster Alpha with node-id: 4821...',
          '[01:14:25] - Zk-Proof established for sharding layer.',
          '[01:15:10] - ERROR: Latency spike in node-id: 2210. Redirecting traffic.',
          '[01:15:11] - Self-healing protocol initiated...',
          '[01:15:12] - Traffic safely redirected to cluster Delta-Mesh.',
          '[01:16:00] - SYSTEM_NOMINAL - Version 2.5 Active.'
        ].map((log, i) => (
          <div key={i} className={log.includes('ERROR') ? 'text-red-400' : ''}>{log}</div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// --- Landing Modules ---

const Hero = ({ onAuth }) => (
  <section className="section-padding text-center">
    <div className="container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <div className="flex justify-center mb-8">
          <span className="badge">Nexus OS v2.5 Deployment Finalized</span>
        </div>
        <h1 className="hero-title mb-6">Scale Agentic Workflows <br /><span className="text-gradient">at Neural Speeds</span></h1>
        <p className="hero-desc mb-10">
          The centralized orchestration engine for the next generation of industrial intelligence.
          Built for scale, secured by decentralized zero-knowledge architecture.
        </p>
        <div className="flex gap-6 justify-center">
          <button onClick={onAuth} className="btn-primary" style={{ padding: '16px 40px', fontSize: '18px' }}>Start Building <ArrowRight size={20} className="ml-2" /></button>
          <button className="btn-secondary" style={{ padding: '16px 40px', fontSize: '18px' }}>Technical Whitepaper</button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="section-padding" style={{ background: 'rgba(2, 6, 23, 0.4)' }}>
    <div className="container">
      <SectionHeader
        title="Engineered for Performance"
        subtitle="Infrastructure components built to handle the most complex autonomous agent fleets."
      />
      <div className="grid-3">
        {[
          { icon: Zap, title: "Neural Sharding", desc: "Partition computational state across global edge clusters with sub-10ms latency." },
          { icon: ShieldCheck, title: "Vault Architecture", desc: "Enterprise-grade encryption with SOC2 Level 3 equivalent zero-knowledge privacy." },
          { icon: TrendingUp, title: "Predictive Ops", desc: "AI-driven anomaly detection to prevent infrastructure failure before it occurs." }
        ].map((f, i) => (
          <GlassCard key={i} className="p-10 text-center">
            <div className="mx-auto mb-6 p-4 w-fit rounded-2xl" style={{ backgroundColor: 'rgba(0, 212, 255, 0.1)' }}>
              <f.icon className="text-[#00d4ff]" size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const WhyNexus = () => (
  <section className="section-padding" style={{ borderTop: '1px solid var(--glass-border)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-5xl font-bold mb-8 tracking-tight">Enterprise Infrastructure <br /><span className="text-gradient">Without the Complexity</span></h2>
          <div className="space-y-8">
            {[
              { t: 'Zero-Knowledge Security', d: 'Your data is encrypted on the edge. Not even our infrastructure nodes can see your internal logic threads.' },
              { t: 'Global Edge Sharding', d: 'Automatic partitioning of computational load across 40+ global regions with sub-10ms synchronization.' },
              { t: 'Elastic GPU Buffering', d: 'Scale inference from 0 to 10k requests per second instantly without provisioning overhead.' }
            ].map(p => (
              <div key={p.t} className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><Check size={20} className="text-primary" /></div>
                <div>
                  <h4 className="text-lg font-bold mb-2">{p.t}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="relative">
          <GlassCard className="p-4 overflow-hidden" style={{ background: 'rgba(255,255,255,0.01)' }}>
            <div className="aspect-video bg-black rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, var(--primary) 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              <Monitor size={80} className="text-slate-800" />
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3 }}
                style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', filter: 'blur(40px)' }}
              />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="section-padding">
    <div className="container">
      <SectionHeader title="Transparent Investment" subtitle="Choose the right scale for your autonomous intelligence hubs." />
      <div className="grid-3">
        {[
          { t: 'Seed', p: '0', f: ['3 Node Clusters', 'Standard API Rate', 'Community Support'] },
          { t: 'Growth', p: '149', f: ['Unlimited Nodes', 'Nexus Core v2.5 PRO', 'Priority Matrix Routing', 'Private Vaults'], featured: true },
          { t: 'Enterprise', p: '999', f: ['Quantum Fabric Support', 'Dedicated Operations', 'On-Prem Hosting', 'Master SLA'] }
        ].map((tier, i) => (
          <GlassCard key={i} className={`p-12 flex flex-col ${tier.featured ? 'border-primary' : ''}`} style={tier.featured ? { borderColor: 'var(--primary)', transform: 'scale(1.05)', backgroundColor: 'rgba(15, 23, 42, 0.8)' } : {}}>
            <h4 className="text-lg font-bold text-slate-500 uppercase tracking-wider mb-2">{tier.t}</h4>
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-5xl font-bold">${tier.p}</span>
              <span className="text-slate-600 font-medium">/mo</span>
            </div>
            <ul className="flex-1 space-y-4 mb-10" style={{ listStyle: 'none' }}>
              {tier.f.map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-400">
                  <CheckCircle2 size={18} className="text-[#00d4ff]" /> {item}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-xl font-bold ${tier.featured ? 'btn-primary' : 'btn-secondary'}`} style={{ justifyContent: 'center' }}>Initialize Tier</button>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => (
  <section className="section-padding" style={{ background: 'rgba(2, 6, 23, 0.4)' }}>
    <div className="container">
      <SectionHeader title="Protocol Knowledge" subtitle="Common inquiries regarding NexusAI neural orchestration." />
      <div style={{ maxWidth: 800, margin: '0 auto' }} className="flex flex-col gap-4">
        {[
          { q: 'How does neural sharding work?', a: 'Neural sharding partitions computational state across a globally distributed network of edge nodes, ensuring sub-10ms synchronization for real-time agentic workflows.' },
          { q: 'Is my data secure in the Vault?', a: 'Yes. We utilize zero-knowledge proofs (Zk-Proofs) to encrypt data at rest and in transit. No human or node can decrypt your core logic threads.' },
          { q: 'Can I port existing Python agents?', a: 'Absolutely. NexusAI supports standard container manifests and has dedicated SDKs for Python, Node.js, and Go for seamless migration.' }
        ].map((item, i) => (
          <GlassCard key={i} className="p-6">
            <div className="flex justify-between items-center cursor-pointer">
              <h4 className="font-bold text-lg">{item.q}</h4>
              <ChevronDown className="text-slate-500" />
            </div>
            <div className="mt-4 text-slate-500 text-sm leading-relaxed">{item.a}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="section-padding" style={{ borderTop: '1px solid var(--glass-border)', background: 'rgba(0, 0, 0, 0.2)' }}>
    <div className="container">
      <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
        <div className="max-w-sm">
          <div className="flex items-center gap-2 text-2xl font-bold mb-6">
            <Zap size={32} className="text-[#00d4ff]" />
            <span>NexusAI</span>
          </div>
          <p className="text-slate-500 font-medium leading-relaxed">
            The next era of industrial intelligence orchestration.
            Automated, decentralized, and built for ultimate performance.
          </p>
          <div className="flex gap-4 mt-8">
            <div className="social-icon" style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Twitter size={20} className="text-slate-500" /></div>
            <div className="social-icon" style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Github size={20} className="text-slate-500" /></div>
            <div className="social-icon" style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Linkedin size={20} className="text-slate-500" /></div>
          </div>
        </div>

        <div className="flex gap-20">
          <div>
            <h5 className="font-bold mb-6">Product</h5>
            <div className="flex flex-col gap-4">
              {['Features', 'Engine', 'Security', 'Roadmap'].map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6">Resources</h5>
            <div className="flex flex-col gap-4">
              {['Documentation', 'API Guide', 'Changelog', 'Status'].map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-slate-600 font-medium">&copy; 2026 NexusAI Intelligence Systems Corporation.</div>
        <div className="flex gap-8">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => <a key={l} href="#" className="text-sm text-slate-600 hover:text-white transition-colors nav-link">{l}</a>)}
        </div>
      </div>
    </div>
  </footer>
);

// --- Root Application ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('nexus_auth') === 'true');
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => { localStorage.setItem('nexus_auth', isLoggedIn); }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    const id = toast.loading('Initializing Neural Link...');
    setTimeout(() => { setIsLoggedIn(true); setShowLogin(false); toast.dismiss(id); toast.success('Connection Secured.'); }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast('Session safely terminated.');
  };

  return (
    <div className="app-root">
      {!isLoggedIn && <Navbar isLoggedIn={isLoggedIn} onAuth={() => setShowLogin(true)} onLogout={handleLogout} />}

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Hero onAuth={() => setShowLogin(true)} />
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 100, opacity: 0.25, paddingTop: 60, paddingBottom: 100 }}>
              {[
                { icon: Globe, name: "ORBITAL" },
                { icon: Cpu, name: "QUANTUM" },
                { icon: ShieldCheck, name: "SURETY" },
                { icon: Database, name: "DATACORE" }
              ].map(b => (
                <div key={b.name} className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-crosshair">
                  <b.icon size={24} />
                  <span className="text-lg font-bold tracking-[0.2em]">{b.name}</span>
                </div>
              ))}
            </div>
            <Features />
            <WhyNexus />
            <Pricing />
            <FAQ />
            <Footer />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Dashboard onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogin && (
          <div className="modal-overlay">
            <motion.div
              className="modal-content glass-card"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold tracking-tight">Access Control</h2>
                <button onClick={() => setShowLogin(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><X size={24} /></button>
              </div>
              <form onSubmit={handleLogin} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Protocol Identifier</label>
                  <input type="email" required className="input-field" placeholder="admin@nexus.ai" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Neural Key</label>
                  <input type="password" required className="input-field" placeholder="••••••••" />
                </div>
                <button type="submit" className="btn-primary w-full py-4 mt-2" style={{ justifyContent: 'center' }}>Synchronize Identity</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Toaster position="bottom-right" />
      <div className="floating-background" style={{ top: '10%', left: '0' }}></div>
      <div className="floating-background" style={{ bottom: '10%', right: '0' }}></div>
    </div>
  );
}
