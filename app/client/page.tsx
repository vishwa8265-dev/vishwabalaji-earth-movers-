import Link from 'next/link';
import { ArrowRight, User, Package, FileText, Settings, Key } from 'lucide-react';

export default function ClientPortal() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 animate-fadeInUp">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 text-sm font-medium mb-6 tracking-wide">
          Client Area
        </span>
        <h1 className="font-rajdhani font-bold text-4xl md:text-5xl text-white mb-4">
          Client <span className="gradient-text-2">Portal Access</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Manage your active projects, view daily work progress, download invoices, and request new machinery securely.
        </p>
      </div>

      <div className="max-w-3xl mx-auto glass rounded-3xl p-8 border border-white/10 flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
          <Key size={32} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Secure Login Required</h2>
        <p className="text-slate-400 text-center mb-8 max-w-md">
          Please login with your verified mobile number to access your project dashboard and work history.
        </p>
        
        <div className="w-full max-w-sm space-y-4 mb-8">
          <div>
            <label className="text-xs text-slate-400 block mb-1.5 ml-1">Registered Mobile Number</label>
            <input type="tel" placeholder="+91 9XXXX XXXXX" className="input-field w-full text-center tracking-widest text-lg py-3" />
          </div>
          <button className="w-full py-3 rounded-xl font-bold bg-blue-500 hover:bg-blue-400 text-white transition-colors shadow-lg shadow-blue-500/20">
            Send OTP
          </button>
        </div>
        
        <div className="border-t border-white/10 pt-6 w-full text-center">
          <p className="text-slate-500 text-sm mb-4">Want to see a live demo of the dashboard?</p>
          <Link href="/dashboard" className="btn-shimmer px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2">
            View Live Dashboard Demo <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
