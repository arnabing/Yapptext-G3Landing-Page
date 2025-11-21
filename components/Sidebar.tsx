import React from 'react';
import { 
  LayoutDashboard, 
  Mic, 
  FileText, 
  Settings, 
  LifeBuoy,
  LogOut,
  Sparkles,
  Activity,
  User
} from 'lucide-react';
import { cn } from '../utils';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', active: true },
    { icon: Mic, label: 'Recordings', active: false },
    { icon: FileText, label: 'Transcripts', active: false },
    { icon: Sparkles, label: 'AI Insights', active: false },
  ];

  return (
    <aside className={cn("flex flex-col h-full w-[280px] bg-[#0f172a] text-white p-6 shrink-0 hidden md:flex transition-all relative overflow-hidden", className)}>
      
      {/* Background Accents for Sidebar */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -right-[30%] w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-[40%] -left-[30%] w-64 h-64 bg-violet-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Logo */}
      <div className="relative z-10 flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 ring-1 ring-white/10">
          <Activity className="w-6 h-6" />
        </div>
        <div>
            <h1 className="text-xl font-bold tracking-tight text-white">YappText</h1>
            <p className="text-xs text-slate-400">AI Transcription</p>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="relative z-10 flex-1 space-y-2">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">Menu</div>
        {navItems.map((item, idx) => (
          <button
            key={idx}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 group relative overflow-hidden",
              item.active 
                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-900/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("w-5 h-5 transition-colors", item.active ? "text-white" : "text-slate-500 group-hover:text-blue-400")} />
            {item.label}
            {item.active && (
                <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
            )}
          </button>
        ))}
      </nav>

      {/* Pro Card */}
      <div className="relative z-10 mt-auto mb-6 p-4 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50">
        <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
            <span className="font-semibold text-sm">Pro Plan</span>
        </div>
        <p className="text-xs text-slate-400 mb-3">580 / 1000 mins used</p>
        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full w-[58%] bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
        </div>
      </div>

      {/* User Profile */}
      <div className="relative z-10 pt-4 border-t border-slate-800/50 flex items-center gap-3 px-2 cursor-pointer hover:bg-white/5 rounded-xl p-2 transition-colors">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 p-0.5 ring-2 ring-slate-800">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
            </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">Alex Morgan</p>
          <p className="text-xs text-slate-500 truncate">alex@yapptext.com</p>
        </div>
        <LogOut className="w-4 h-4 text-slate-500 hover:text-white" />
      </div>
    </aside>
  );
};

export default Sidebar;