import Link from 'next/link';
import { Home, Truck, Briefcase, FileText, Settings, LogOut, Bell, User } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 glass border-r border-amber-400/10 z-30 transition-transform">
        <div className="h-full flex flex-col">
          {/* Logo/Brand area */}
          <div className="h-16 flex items-center px-6 border-b border-amber-400/10">
            <Link href="/" className="font-rajdhani font-bold text-xl gradient-text tracking-wide">
              VISHWABALAJI
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {[
              { href: '/dashboard', label: 'Overview', icon: Home },
              { href: '/dashboard/vehicles', label: 'Fleet & Tracking', icon: Truck },
              { href: '/dashboard/jobs', label: 'Work History', icon: Briefcase },
              { href: '/dashboard/invoices', label: 'Invoices', icon: FileText },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-all"
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User Section at bottom */}
          <div className="p-4 border-t border-amber-400/10">
            <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-all">
              <Settings size={18} /> Settings
            </Link>
            <div className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all">
              <LogOut size={18} /> Logout
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-w-0">
        {/* Top Header */}
        <header className="h-16 glass border-b border-amber-400/10 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="text-sm text-slate-400">
            Welcome back, <span className="text-white font-medium">Satish Reddy</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-slate-300 hover:text-amber-400 transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
            </button>
            <button className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-400/20 text-amber-400">
              <User size={16} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
