'use client';
import { useState } from 'react';
import { Download, FileText, Search, CreditCard, Clock, Filter, CheckCircle, AlertCircle } from 'lucide-react';

const invoices = [
  { id: 'INV-2405-01', client: 'City Corporation', project: 'Road Levelling Work', date: 'Oct 12, 2024', due: 'Oct 26, 2024', amount: 21750, status: 'paid' },
  { id: 'INV-2404-01', client: 'Ramesh Krishnan', project: 'Farm Land Clearing', date: 'Oct 10, 2024', due: 'Oct 24, 2024', amount: 14400, status: 'pending' },
  { id: 'INV-2402-01', client: 'Tiruppur Textiles', project: 'Foundation Digging', date: 'Oct 08, 2024', due: 'Oct 22, 2024', amount: 26400, status: 'paid' },
  { id: 'INV-2398-01', client: 'L&T Builders', project: 'Material Transport', date: 'Sep 30, 2024', due: 'Oct 14, 2024', amount: 21600, status: 'overdue' },
];

export default function InvoicesPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? invoices : invoices.filter(i => i.status === filter);

  const totalOutstanding = invoices.filter(i => i.status !== 'paid').reduce((sum, i) => sum + i.amount, 0);
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="animate-fadeInUp">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-amber-400/10 gap-4">
        <div>
          <h1 className="font-rajdhani font-bold text-3xl text-white mb-2">Invoices & Billing</h1>
          <p className="text-slate-400 text-sm">Manage job invoices, track payments, and generate bills.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-shimmer px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2">
            <FileText size={16} /> Generate Invoice
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass rounded-2xl p-6 border-l-4 border-green-500">
          <div className="text-slate-400 text-sm mb-1 font-medium">Total Paid (This Month)</div>
          <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
            ₹{totalPaid.toLocaleString()} <CheckCircle size={20} className="text-green-500" />
          </div>
          <div className="text-xs text-green-400">+12% from last month</div>
        </div>
        <div className="glass rounded-2xl p-6 border-l-4 border-amber-400">
          <div className="text-slate-400 text-sm mb-1 font-medium">Outstanding Amount</div>
          <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
            ₹{totalOutstanding.toLocaleString()} <Clock size={20} className="text-amber-400" />
          </div>
          <div className="text-xs text-slate-400">2 pending invoices</div>
        </div>
        <div className="glass rounded-2xl p-6 border-l-4 border-red-500">
          <div className="text-slate-400 text-sm mb-1 font-medium">Overdue</div>
          <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
            ₹21,600 <AlertCircle size={20} className="text-red-500" />
          </div>
          <div className="text-xs text-red-400">1 invoice overdue by 2 days</div>
        </div>
      </div>

      {/* Invoice List */}
      <div className="glass rounded-2xl overflow-hidden border border-white/10 flex flex-col">
        <div className="p-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {['all', 'paid', 'pending', 'overdue'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  filter === f ? 'bg-amber-400 text-[#020617]' : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search invoices..." 
              className="bg-[#0a1628] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-400 w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table min-w-[800px]">
            <thead>
              <tr>
                <th>Invoice details</th>
                <th>Client & Project</th>
                <th>Dates</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id} className="group hover:bg-white/5 transition-colors">
                  <td>
                    <div className="font-semibold text-white flex items-center gap-2 mb-1">
                      <FileText size={14} className="text-amber-400" /> {inv.id}
                    </div>
                  </td>
                  <td>
                    <div className="text-sm font-medium text-white mb-1">{inv.client}</div>
                    <div className="text-xs text-slate-400">{inv.project}</div>
                  </td>
                  <td>
                    <div className="text-xs text-slate-300 mb-1">Issued: {inv.date}</div>
                    <div className="text-xs text-amber-400/80">Due: {inv.due}</div>
                  </td>
                  <td>
                    <div className="text-sm font-bold text-white">₹{inv.amount.toLocaleString()}</div>
                  </td>
                  <td>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest
                      ${inv.status === 'paid' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                        inv.status === 'pending' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 
                        'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                      {inv.status === 'paid' && <CheckCircle size={10} />}
                      {inv.status === 'pending' && <Clock size={10} />}
                      {inv.status === 'overdue' && <AlertCircle size={10} />}
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      {inv.status !== 'paid' && (
                        <button className="px-3 py-1.5 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-colors text-xs font-semibold flex items-center gap-1">
                          <CreditCard size={12} /> Record Pay
                        </button>
                      )}
                      <button className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:bg-amber-400 hover:text-black transition-colors" title="Download PDF">
                        <Download size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filtered.length === 0 && (
          <div className="p-12 text-center text-slate-500 flex flex-col items-center">
            <Filter size={32} className="mb-3 opacity-20" />
            <p>No invoices found matching the current filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
