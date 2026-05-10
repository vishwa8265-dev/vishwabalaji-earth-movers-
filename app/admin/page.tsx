import Link from 'next/link';
import { ArrowRight, ShieldCheck, Database, Users, Truck } from 'lucide-react';

export default function AdminPortal() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 animate-fadeInUp">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-500 text-sm font-medium mb-6 tracking-wide">
          Admin Area
        </span>
        <h1 className="font-rajdhani font-bold text-4xl md:text-5xl text-white mb-4">
          Admin <span className="text-red-500">Workspace</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Centralized control for fleet management, driver allocation, invoice generation, and financial reporting.
        </p>
      </div>

      <div className="max-w-3xl mx-auto glass rounded-3xl p-8 border border-white/10 flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(239,68,68,0.3)]">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Internal Team Access Only</h2>
        <p className="text-slate-400 text-center mb-8 max-w-md">
          This portal is restricted to authorized personnel of Vishwabalaji Earth Movers. 
        </p>
        
        <div className="w-full max-w-sm space-y-4 mb-8">
          <div>
            <label className="text-xs text-slate-400 block mb-1.5 ml-1">Admin ID</label>
            <input type="text" placeholder="Enter ID" className="input-field w-full" />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1.5 ml-1">Password</label>
            <input type="password" placeholder="••••••••" className="input-field w-full" />
          </div>
          <button className="w-full py-3 rounded-xl font-bold bg-red-500 hover:bg-red-400 text-white transition-colors shadow-lg shadow-red-500/20">
            Secure Login
          </button>
        </div>
        
        <div className="border-t border-white/10 pt-6 w-full text-center">
          <p className="text-slate-500 text-sm mb-4">View Operations Dashboard (Demo Access)</p>
          <div className="flex flex-wrap gap-3 justify-center">
             <Link href="/dashboard" className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-slate-300 hover:text-amber-400 hover:border-amber-400/50 transition-colors inline-flex items-center gap-2">
              Overview <ArrowRight size={14} />
            </Link>
            <Link href="/dashboard/vehicles" className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-slate-300 hover:text-amber-400 hover:border-amber-400/50 transition-colors inline-flex items-center gap-2">
              GPS Tracking <Truck size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
