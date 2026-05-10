'use client';
import { useState } from 'react';
import { Calendar, Clock, MapPin, Search, FileText, CheckCircle, Upload, Plus } from 'lucide-react';

const jobsList = [
  { id: 'JOB-2405', client: 'City Corporation', project: 'Road Levelling Work', date: 'Oct 12, 2024', status: 'completed', hours: 14.5, amount: 21750, loc: 'Coimbatore South', machine: 'JCB Backhoe' },
  { id: 'JOB-2404', client: 'Ramesh Krishnan', project: 'Farm Land Clearing', date: 'Oct 10, 2024', status: 'completed', hours: 8, amount: 14400, loc: 'Pollachi', machine: 'Excavator' },
  { id: 'JOB-2402', client: 'Tiruppur Textiles', project: 'Foundation Digging', date: 'Oct 08, 2024', status: 'completed', hours: 12, amount: 26400, loc: 'Tiruppur', machine: 'Excavator' },
  { id: 'JOB-2398', client: 'L&T Builders', project: 'Material Transport', date: 'Oct 05, 2024', status: 'completed', hours: 24, amount: 21600, loc: 'Avinashi', machine: 'Tipper Lorry 18T' },
];

export default function WorkHistoryPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="animate-fadeInUp">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-amber-400/10 gap-4">
        <div>
          <h1 className="font-rajdhani font-bold text-3xl text-white mb-2">Work History & Jobs</h1>
          <p className="text-slate-400 text-sm">View completed job orders, hours tracked, and generated invoices.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search jobs..." 
              className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="btn-shimmer px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            <Plus size={16} /> New Job Order
          </button>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="data-table min-w-[800px]">
            <thead>
              <tr>
                <th>Job ID</th>
                <th>Client Details</th>
                <th>Machine & Location</th>
                <th>Work Date</th>
                <th>Hours Tracked</th>
                <th>Invoice Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobsList.map((job) => (
                <tr key={job.id} className="group">
                  <td>
                    <div className="font-semibold text-white mb-1">{job.id}</div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      <CheckCircle size={10} /> {job.status}
                    </span>
                  </td>
                  <td>
                    <div className="text-sm font-medium text-white mb-1">{job.client}</div>
                    <div className="text-xs text-slate-400 truncate max-w-[150px]">{job.project}</div>
                  </td>
                  <td>
                    <div className="text-sm text-amber-400 mb-1">{job.machine}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin size={10} /> {job.loc}
                    </div>
                  </td>
                  <td>
                    <div className="text-sm text-slate-300 flex items-center gap-2">
                      <Calendar size={14} className="text-slate-500" /> {job.date}
                    </div>
                  </td>
                  <td>
                    <div className="text-sm font-medium text-white flex items-center gap-2">
                      <Clock size={14} className="text-slate-500" /> {job.hours} hrs
                    </div>
                  </td>
                  <td>
                    <div className="text-sm font-bold text-white mb-1">₹{job.amount.toLocaleString()}</div>
                    <div className="text-[10px] text-slate-500">Paid full</div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors" title="View Photos">
                        <Upload size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400 hover:text-black transition-colors" title="Download Invoice">
                        <FileText size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload/New Job Modal Simulation */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="glass rounded-3xl max-w-lg w-full p-8 border border-amber-400/30">
            <h3 className="font-rajdhani font-bold text-2xl text-white mb-2">Create New Job Order</h3>
            <p className="text-sm text-slate-400 mb-6">Enter details for the new work requirement.</p>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Client Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-400" placeholder="Enter name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Machine Type</label>
                  <select className="w-full bg-[#0a1628] border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-400">
                    <option>JCB Backhoe</option>
                    <option>Excavator</option>
                    <option>Tipper Lorry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Expected Date</label>
                  <input type="date" className="w-full bg-[#0a1628] border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-400" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Work Location</label>
                <input type="text" className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-amber-400" placeholder="Area / City" />
              </div>
              <div className="p-4 border border-dashed border-white/20 rounded-xl bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:border-amber-400/50 transition-colors">
                <Upload size={24} className="text-slate-400 mb-2" />
                <span className="text-xs text-slate-400">Click to upload site photos/requirements</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border border-white/20 rounded-xl text-slate-300 text-sm hover:bg-white/5"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="flex-[2] btn-shimmer py-3 rounded-xl text-sm font-semibold"
              >
                Create Job Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
