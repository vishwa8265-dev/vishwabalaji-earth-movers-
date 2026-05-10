import { Clock, TrendingUp, AlertCircle, FileText, CheckCircle, Bell } from 'lucide-react';

export default function DashboardOverviewPage() {
  return (
    <div className="vishwabalaji earth movers">
      <h1 className="font-rajdhani font-bold text-3xl text-white mb-2">Dashboard Overview</h1>
      <p className="text-slate-400 text-sm mb-8">Here is what is happening across your active projects today.</p>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Jobs', value: '4', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10' },
          { label: 'Hours Tracked', value: '32.5h', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
          { label: 'Pending Invoices', value: '₹45,200', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Alerts', value: '2', icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-2xl p-6 relative overflow-hidden">
            <div className={`absolute top-0 right-0 p-4 opacity-20 ${stat.color}`}>
              <stat.icon size={64} />
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Jobs List */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-white">Active Jobs Today</h2>
            <button className="text-xs text-amber-400 hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            {[
              { id: 'JOB-2401', client: 'Kumar Constructions', type: 'JCB Backhoe', loc: 'Anna Nagar, Chennai', status: 'In Progress', hours: '4h 30m' },
              { id: 'JOB-2403', client: 'Tiruppur Textiles', type: 'Foundation Digging', loc: 'Tiruppur', status: 'Waiting Parts', hours: '1h 15m' },
              { id: 'JOB-2405', client: 'City Corporation', type: 'Road Levelling', loc: 'Coimbatore', status: 'In Progress', hours: '6h 00m' },
            ].map((job, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-amber-400/20 card-hover cursor-pointer">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-amber-400">{job.id}</span>
                    <span className="text-sm font-medium text-white">{job.client}</span>
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-2">
                    <span>{job.type}</span> • <span>{job.loc}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5 mb-1">
                    {job.status === 'In Progress' ? (
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-amber-400"></span>
                    )}
                    <span className="text-xs text-slate-300">{job.status}</span>
                  </div>
                  <div className="text-xs font-medium text-amber-400 flex items-center justify-end gap-1">
                    <Clock size={12} /> {job.hours}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications / Timeline */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-white">Recent Updates</h2>
            <Bell size={16} className="text-slate-400" />
          </div>

          <div className="relative border-l border-amber-400/20 ml-2 space-y-6 pb-4">
            {[
              { time: '10:30 AM', title: 'Work Started', desc: 'JCB Operator Ramesh started working on JOB-2401', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/20' },
              { time: '09:15 AM', title: 'Fuel Alert', desc: 'Excavator CAT-320D fuel level below 20%', icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-400/20' },
              { time: 'Yesterday', title: 'Invoice Paid', desc: 'Payment of ₹12,000 received for JOB-2398', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/20' },
            ].map((feed, i) => (
              <div key={i} className="relative pl-6">
                <div className={`absolute -left-3.5 top-0 w-7 h-7 rounded-full flex items-center justify-center ${feed.bg}`}>
                  <feed.icon size={12} className={feed.color} />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 mb-0.5">{feed.time}</div>
                  <div className="text-sm font-semibold text-white mb-1">{feed.title}</div>
                  <div className="text-xs text-slate-400 leading-relaxed">{feed.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
