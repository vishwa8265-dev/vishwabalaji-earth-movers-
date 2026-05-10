'use client';
import { useState } from 'react';
import { MapPin, Truck, Navigation, Activity, Search, AlertCircle, Filter } from 'lucide-react';

const fleet = [
  { id: 'TN39-BQ-1234', type: 'JCB Backhoe', status: 'moving', speed: '45 km/h', fuel: 65, loc: 'Avinashi Road, Coimbatore', driver: 'Ramesh K.', lat: 11.0168, lng: 76.9558 },
  { id: 'TN43-AS-9087', type: 'Excavator', status: 'working', speed: '0 km/h', fuel: 20, loc: 'Tiruppur Site A', driver: 'Sasi M.', lat: 11.1085, lng: 77.3411, alert: 'Low Fuel' },
  { id: 'TN38-ZZ-5544', type: 'Tipper Lorry', status: 'idle', speed: '0 km/h', fuel: 80, loc: 'Main Yard', driver: 'Kumar B.', lat: 11.0400, lng: 76.9900 },
  { id: 'TN39-CF-1122', type: 'JCB Backhoe', status: 'working', speed: '2 km/h', fuel: 45, loc: 'Pollachi Road', driver: 'Mani P.', lat: 10.6609, lng: 77.0048 },
];

export default function GPSVehiclesPage() {
  const [filter, setFilter] = useState('all');

  const filteredFleet = filter === 'all' ? fleet : fleet.filter(v => v.status === filter);

  return (
    <div className="animate-fadeInUp">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-amber-400/10 gap-4">
        <div>
          <h1 className="font-rajdhani font-bold text-3xl text-white mb-2">Fleet GPS Tracking</h1>
          <p className="text-slate-400 text-sm">Real-time location and status of your active vehicles.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search vehicle..." 
              className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <button className="p-2 border border-white/10 bg-white/5 rounded-xl text-slate-300 hover:text-amber-400 transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Vehicles List */}
        <div className="glass rounded-2xl p-6 lg:h-[600px] flex flex-col">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none">
            {['all', 'moving', 'working', 'idle'].map(f => (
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

          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {filteredFleet.map((v) => (
              <div key={v.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition-colors cursor-pointer group">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Truck size={16} className={v.status === 'working' ? 'text-green-400' : v.status === 'moving' ? 'text-blue-400' : 'text-slate-400'} />
                    <span className="font-semibold text-white group-hover:text-amber-400 transition-colors">{v.id}</span>
                  </div>
                  {v.alert && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">
                      <AlertCircle size={10} /> {v.alert}
                    </span>
                  )}
                </div>
                
                <div className="text-xs text-slate-400 mb-3">{v.type} • {v.driver}</div>
                
                <div className="flex items-center gap-2 text-xs text-slate-300 mb-3">
                  <MapPin size={12} className="text-amber-400" />
                  <span className="truncate">{v.loc}</span>
                </div>
                
                <div className="flex items-center justify-between text-xs pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Navigation size={12} className={v.status === 'moving' ? 'text-blue-400' : 'text-slate-500'} /> 
                    {v.speed}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`h-1.5 rounded-full w-12 ${v.fuel < 25 ? 'bg-red-500' : v.fuel < 50 ? 'bg-amber-400' : 'bg-green-500'}`}></span>
                    {v.fuel}% Fuel
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map View Simulation */}
        <div className="lg:col-span-2 glass rounded-2xl relative overflow-hidden h-[400px] lg:h-[600px] border border-white/10 bg-[#0a1628]">
          {/* Map grid background pattern */}
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: 'linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
          </div>
          
          {/* Roads simulation */}
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
            <polyline points="100,500 200,400 350,420 500,200 800,100" fill="none" stroke="#64748b" strokeWidth="8" />
            <polyline points="0,200 400,200 600,400 800,500" fill="none" stroke="#64748b" strokeWidth="6" />
          </svg>

          {/* Markers */}
          {fleet.map((v, i) => (
            <div key={v.id} 
                 className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                 style={{ left: `${20 + (i * 25)}%`, top: `${30 + (i * 15)}%` }}>
              
              {/* Radar pulse effect for moving/working */}
              {v.status !== 'idle' && (
                <div className={`absolute inset-0 rounded-full animate-ping opacity-30 ${v.status === 'working' ? 'bg-green-500' : 'bg-blue-500'} scale-150`}></div>
              )}
              
              {/* Marker Icon */}
              <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#0a1628] shadow-lg ${
                v.status === 'working' ? 'bg-green-500 text-white' : 
                v.status === 'moving' ? 'bg-blue-500 text-white' : 'bg-slate-400 text-[#0a1628]'
              }`}>
                {v.type.includes('JCB') ? <Activity size={18} /> : <Truck size={18} />}
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[#0a1628] border border-amber-400/30 rounded-lg p-3 shadow-2xl opacity-0 scale-95 origin-bottom transition-all group-hover:opacity-100 group-hover:scale-100 pointer-events-none z-20">
                <div className="text-amber-400 font-bold text-xs mb-1">{v.id}</div>
                <div className="text-white text-xs mb-1">{v.loc}</div>
                <div className="text-slate-400 text-[10px] flex justify-between">
                  <span>Speed: {v.speed}</span>
                  <span>Fuel: {v.fuel}%</span>
                </div>
              </div>
            </div>
          ))}

          {/* Map Overlay Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button className="w-10 h-10 bg-[#0a1628]/80 text-white rounded-xl border border-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-[#0a1628] transition-colors shadow-lg backdrop-blur">
              +
            </button>
            <button className="w-10 h-10 bg-[#0a1628]/80 text-white rounded-xl border border-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-[#0a1628] transition-colors shadow-lg backdrop-blur">
              -
            </button>
          </div>
          
          <div className="absolute bottom-4 left-4 bg-[#0a1628]/80 backdrop-blur rounded-xl border border-white/10 p-3 shadow-lg">
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="text-xs text-slate-300">Working</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span className="text-xs text-slate-300">Moving</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-400"></span>
                <span className="text-xs text-slate-300">Idle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
