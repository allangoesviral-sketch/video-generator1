import { motion } from "framer-motion";
import { Activity, Bot, Zap, BarChart3, Shield, Globe, Cpu } from "lucide-react";

export function Dashboard() {
  return (
    <div className="relative z-10 mx-auto max-w-6xl rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-amber-500/80" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
          <Shield className="h-3 w-3" />
          <span>Secure Connection</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-12 gap-6 p-8 h-[600px]">
        
        {/* Sidebar / Nav */}
        <div className="col-span-3 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-white">Nexus AI</h2>
            <p className="text-xs text-slate-400">Enterprise Automation</p>
          </div>
          
          <nav className="space-y-2">
            {[
              { icon: Activity, label: "Live Monitor", active: true },
              { icon: Bot, label: "AI Agents", active: false },
              { icon: BarChart3, label: "Analytics", active: false },
              { icon: Globe, label: "Network", active: false },
              { icon: Cpu, label: "Processing", active: false },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  item.active 
                    ? "bg-blue-600/20 text-blue-200 border border-blue-500/30" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </motion.div>
            ))}
          </nav>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 p-4 border border-indigo-500/20"
          >
            <div className="flex items-center gap-2 text-indigo-300 mb-2">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-semibold">System Status</span>
            </div>
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-xs text-slate-400">Uptime maintained</div>
            
            {/* Animated bar */}
            <div className="mt-3 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
              <motion.div 
                className="h-full bg-indigo-500"
                animate={{ width: ["0%", "100%"] }}
                transition={{ duration: 2, ease: "circOut" }}
              />
            </div>
          </motion.div>

          {/* Network Map Mini Visualization */}
          <div className="relative h-32 w-full overflow-hidden rounded-xl bg-slate-900/50 border border-white/5 p-2">
            <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative h-20 w-20">
                    <motion.div 
                        className="absolute inset-0 rounded-full border border-blue-500/30"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div 
                        className="absolute inset-0 rounded-full border border-cyan-500/30"
                        animate={{ scale: [1, 1.2], opacity: [0.5, 0] }}
                        transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                    />
                    <div className="absolute inset-0 m-auto h-2 w-2 rounded-full bg-white shadow-[0_0_10px_white]" />
                    {/* Connecting lines */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <motion.div
                            key={deg}
                            className="absolute top-1/2 left-1/2 h-[1px] w-10 bg-gradient-to-r from-blue-500/50 to-transparent origin-left"
                            style={{ rotate: deg }}
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                        />
                    ))}
                 </div>
            </div>
            <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 font-mono">NET_TOPOLOGY_V1</div>
          </div>
        </div>

        {/* Main Dashboard View */}
        <div className="col-span-9 grid grid-rows-2 gap-6">
          {/* Top Row: Metrics */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { label: "Active Users", value: "12,405", change: "+12%", color: "text-emerald-400" },
              { label: "Requests/sec", value: "842", change: "+5%", color: "text-blue-400" },
              { label: "AI Predictions", value: "1.2M", change: "+24%", color: "text-purple-400" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.2 }}
                className="rounded-xl bg-white/5 p-6 backdrop-blur-md border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="text-sm text-slate-400">{stat.label}</div>
                <div className="mt-2 text-3xl font-bold text-white">{stat.value}</div>
                <div className={`mt-1 text-xs ${stat.color} flex items-center gap-1`}>
                  <Activity className="h-3 w-3" />
                  {stat.change} vs last hour
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Row: Main Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8 }}
            className="relative rounded-xl bg-slate-900/50 border border-white/5 p-6 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Real-time Traffic Analysis</h3>
              <div className="flex gap-2">
                 <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                 <span className="text-xs text-slate-400">Live</span>
              </div>
            </div>
            
            {/* Fake Chart Lines */}
            <div className="absolute bottom-0 left-0 right-0 h-48 flex items-end justify-between px-6 pb-6 gap-1">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-full bg-gradient-to-t from-blue-600/50 to-cyan-400/50 rounded-t-sm"
                  initial={{ height: "10%" }}
                  animate={{ 
                    height: [`${20 + Math.random() * 30}%`, `${40 + Math.random() * 60}%`, `${20 + Math.random() * 30}%`] 
                  }}
                  transition={{ 
                    duration: 2 + Math.random() * 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                />
              ))}
            </div>
            
            {/* Floating overlay data points */}
            <motion.div 
              className="absolute top-1/2 left-1/4 p-3 rounded-lg bg-slate-800/80 backdrop-blur border border-slate-700"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-xs text-slate-400">Anomaly Detected</div>
              <div className="text-sm font-mono text-red-400">ID: #9928-X</div>
            </motion.div>

             <motion.div 
              className="absolute top-1/3 right-1/4 p-3 rounded-lg bg-slate-800/80 backdrop-blur border border-slate-700"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="text-xs text-slate-400">Optimization</div>
              <div className="text-sm font-mono text-emerald-400">Efficiency +45%</div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
