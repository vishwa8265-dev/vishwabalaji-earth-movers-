'use client';
import { useState } from 'react';
import { Calculator, ArrowRight, Truck } from 'lucide-react';
import Link from 'next/link';

const vehicles = [
  { id: 'jcb-3dx', name: 'JCB Backhoe 3CX', rate: 900 },
  { id: 'jcb-3d', name: 'Excavator jcb 3D', rate: 900 },
  { id: 'tipper-18', name: 'Tipper Lorry 18T', rate:7500},
];

export default function HourlyCalculator() {
  const [vehicleRate, setVehicleRate] = useState(vehicles[0].rate);
  const [hours, setHours] = useState(8);
  const [includeFuel, setIncludeFuel] = useState(false);

  // New Slab Calculation Logic
  let baseCost = 0;
  if (hours >= 3 && hours < 5) {
    baseCost = 3600;
  } else if (hours >= 5 && hours < 8) {
    baseCost = 5600;
  } else if (hours >= 8) {
    baseCost = 5600 + ((hours - 8) * 1000); // 1000/hr after 8 hours
  }

  const fuelCost = includeFuel ? (150 * hours) : 0;
  const total = baseCost + fuelCost;

  return (
    <div className="glass-light rounded-2xl p-6 relative overflow-hidden backdrop-blur-xl border border-white/20 shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center">
          <Calculator size={20} />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">Quick Hourly Calc</h3>
          <p className="text-xs text-slate-300">Estimates strictly per hour</p>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <div>
          <label className="text-xs text-slate-400 block mb-1.5 font-medium">Select Machine</label>
          <select 
            className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors appearance-none"
            value={vehicleRate}
            onChange={(e) => setVehicleRate(Number(e.target.value))}
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.rate} className="bg-[#0f2040] text-slate-200">
                {v.name} (₹{v.rate}/hr)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
            <span>Work Duration (Hours)</span>
            <span className="text-amber-400 font-bold">{hours} {hours === 24 ? "hrs+" : "hrs"}</span>
          </label>
          <input 
            type="range" 
            min="3" max="24" step="1"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full accent-amber-400 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 px-1">
            <span>Min 3h</span>
            <span>24h+</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 cursor-pointer" onClick={() => setIncludeFuel(!includeFuel)}>
          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${includeFuel ? 'bg-amber-400 border-amber-400' : 'bg-white/10 border-white/30'}`}>
            {includeFuel && <svg className="w-3 h-3 text-[#0a1628]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
          </div>
          <span className="text-sm text-slate-300 select-none">Include Fuel (₹150/hr)</span>
        </div>

        <div className="border-t border-white/10 pt-4 mt-2">
          <div className="flex justify-between items-end mb-4">
            <span className="text-sm text-slate-400 font-medium">Estimated Total</span>
            <div className="text-right">
              <div className="font-rajdhani font-bold text-3xl text-white">₹{total.toLocaleString()}</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wide flex items-center justify-end gap-1">
                <Truck size={10} /> Base + Fuel
              </div>
            </div>
          </div>
          
          <Link href="/estimator" className="w-full btn-shimmer py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all">
            Get Full Estimate <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
