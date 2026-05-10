'use client';
import { useState, useEffect } from 'react';
import { Calculator, Clock, Truck, DollarSign, FileText, ArrowRight, Download } from 'lucide-react';

const vehicles = [
  { id: 'jcb-3cx', name: 'JCB Backhoe 3CX', rate: 1000, category: 'JCB' },
  { id: 'jcb-skid', name: 'JCB Skid Steer', rate: 1000, category: 'JCB' },
  { id: 'mini-ex', name: 'Mini Excavator (CAT 308)', rate: 1000, category: 'Excavator' },
  { id: 'cat-320', name: 'Hydraulic Excavator (CAT 320D)', rate: 1000, category: 'Excavator' },
  { id: 'tipper-18', name: 'Tipper Lorry (18T)', rate: 1000, category: 'Lorry' },
];

const projectTypes = ['Foundation Excavation', 'Land Leveling', 'Road Construction', 'Material Transport', 'Site Clearance', 'Irrigation Works', 'Demolition & Clearance'];

export default function EstimatorPage() {
  const [form, setForm] = useState({
    projectType: '',
    vehicleId: '',
    hours: 8,
    days: 1,
    fuelIncluded: false,
    operatorRequired: true,
    mobilization: 0,
    discount: 0,
    clientName: '',
    phone: '',
    location: '',
  });
  const [showQuote, setShowQuote] = useState(false);

  const selectedVehicle = vehicles.find(v => v.id === form.vehicleId);
  const baseRate = selectedVehicle?.rate ?? 0;
  
  // Calculate Base Cost per day using slabs
  const calculateDailyCost = (hrs: number) => {
    if (hrs < 3) return 3600; // Minimum flat rate
    if (hrs >= 3 && hrs < 5) return 3600;
    if (hrs >= 5 && hrs < 8) return 5600;
    return 5600 + ((hrs - 8) * 1000); // 1000/hr after 8 hours
  };

  const totalHours = form.hours * form.days;
  const baseAmount = calculateDailyCost(form.hours) * form.days;
  
  const fuelCost = form.fuelIncluded ? totalHours * 150 : 0;
  const operatorCost = form.operatorRequired ? totalHours * 200 : 0;
  const mobilizationCost = Number(form.mobilization);
  const subtotal = baseAmount + fuelCost + operatorCost + mobilizationCost;
  const discountAmount = (subtotal * Number(form.discount)) / 100;
  const gst = (subtotal - discountAmount) * 0.18;
  const total = subtotal - discountAmount + gst;

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="text-center mb-12 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Instant Pricing</p>
        <h1 className="font-rajdhani font-bold text-5xl text-white mb-4">Cost <span className="gradient-text">Estimator</span></h1>
        <p className="text-slate-400 max-w-xl mx-auto">Get an instant cost estimate for your earth moving project. All prices include GST.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass rounded-3xl p-8 animate-fadeInLeft">
          <h2 className="font-semibold text-white text-lg mb-6 flex items-center gap-2">
            <Calculator size={20} className="text-amber-400" /> Project Details
          </h2>

          <div className="space-y-5">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Your Name</label>
              <input className="input-field" placeholder="Client name" value={form.clientName}
                onChange={e => setForm({ ...form, clientName: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Phone Number</label>
                <input className="input-field" placeholder="+91 98765 XXXXX" value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Project Location</label>
                <input className="input-field" placeholder="City / Area" value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Project Type</label>
              <select className="input-field" value={form.projectType} onChange={e => setForm({ ...form, projectType: e.target.value })}>
                <option value="">-- Select project type --</option>
                {projectTypes.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Vehicle / Machine</label>
              <select className="input-field" value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })}>
                <option value="">-- Select vehicle --</option>
                {['JCB', 'Excavator', 'Lorry'].map(cat => (
                  <optgroup key={cat} label={cat}>
                    {vehicles.filter(v => v.category === cat).map(v => (
                      <option key={v.id} value={v.id}>{v.name} — ₹{v.rate.toLocaleString()}/hr</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Hours per Day</label>
                <input type="number" min="1" max="24" className="input-field" value={form.hours}
                  onChange={e => setForm({ ...form, hours: Number(e.target.value) })} />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Number of Days</label>
                <input type="number" min="1" className="input-field" value={form.days}
                  onChange={e => setForm({ ...form, days: Number(e.target.value) })} />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Mobilization Charge (₹)</label>
              <input type="number" min="0" className="input-field" placeholder="Transport cost to site"
                value={form.mobilization} onChange={e => setForm({ ...form, mobilization: Number(e.target.value) })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Discount (%)</label>
              <input type="number" min="0" max="50" className="input-field" placeholder="0"
                value={form.discount} onChange={e => setForm({ ...form, discount: Number(e.target.value) })} />
            </div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-amber-400"
                  checked={form.fuelIncluded} onChange={e => setForm({ ...form, fuelIncluded: e.target.checked })} />
                <span className="text-sm text-slate-400">Include Fuel (₹150/hr)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded accent-amber-400"
                  checked={form.operatorRequired} onChange={e => setForm({ ...form, operatorRequired: e.target.checked })} />
                <span className="text-sm text-slate-400">Operator (₹200/hr)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="animate-fadeInRight">
          <div className="glass rounded-3xl p-8 sticky top-24">
            <h2 className="font-semibold text-white text-lg mb-6 flex items-center gap-2">
              <FileText size={20} className="text-amber-400" /> Cost Estimate
            </h2>

            {!selectedVehicle ? (
              <div className="text-center py-12 text-slate-500">
                <Calculator size={40} className="mx-auto mb-3 opacity-40" />
                <p className="text-sm">Select a vehicle and enter hours to see an estimate.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Summary */}
                <div className="bg-white/5 rounded-2xl p-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2"><Truck size={14} /> {selectedVehicle.name}</span>
                    <span className="text-white">₹{baseRate.toLocaleString()}/hr</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2"><Clock size={14} /> {totalHours} hours ({form.days}d × {form.hours}h)</span>
                    <span className="text-white">₹{baseAmount.toLocaleString()}</span>
                  </div>
                  {form.fuelIncluded && (
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">⛽ Fuel Cost</span>
                      <span className="text-white">₹{fuelCost.toLocaleString()}</span>
                    </div>
                  )}
                  {form.operatorRequired && (
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">👷 Operator</span>
                      <span className="text-white">₹{operatorCost.toLocaleString()}</span>
                    </div>
                  )}
                  {mobilizationCost > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">🚚 Mobilization</span>
                      <span className="text-white">₹{mobilizationCost.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="border-t border-white/10 pt-3 flex justify-between text-sm">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="text-white">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Discount ({form.discount}%)</span>
                      <span>−₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>GST (18%)</span>
                    <span>₹{Math.round(gst).toLocaleString()}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="glass rounded-2xl p-5 text-center animate-pulse-glow">
                  <div className="text-slate-400 text-sm mb-1">Estimated Total</div>
                  <div className="font-rajdhani font-bold text-4xl gradient-text">
                    ₹{Math.round(total).toLocaleString()}
                  </div>
                  <div className="text-slate-500 text-xs mt-1">Inclusive of GST</div>
                </div>

                {/* Per day */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-amber-400 font-bold text-lg">₹{Math.round(total / form.days).toLocaleString()}</div>
                    <div className="text-slate-500 text-xs">Per Day</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-amber-400 font-bold text-lg">₹{Math.round(total / totalHours).toLocaleString()}</div>
                    <div className="text-slate-500 text-xs">Per Hour (All-in)</div>
                  </div>
                </div>

                <button
                  onClick={() => setShowQuote(true)}
                  className="w-full btn-shimmer py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2">
                  <Download size={16} /> Get Final Quote
                </button>
                <a href="https://wa.me/919841918265" target="_blank" rel="noreferrer"
                  className="w-full block py-3 rounded-xl font-semibold bg-green-500 hover:bg-green-400 text-white text-center transition-all text-sm shadow-[0_4px_15px_rgba(34,197,94,0.3)]">
                  📲 Book via WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="glass rounded-2xl p-5 mt-8 text-sm text-slate-400 leading-relaxed">
        <strong className="text-amber-400">📋 Note:</strong> This is an approximate estimate. Final pricing may vary based on site conditions, terrain difficulty, and material type. A site inspection may be required for precise quotation.
      </div>

      {/* Quote Modal */}
      {showQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="glass rounded-3xl max-w-md w-full p-8 animate-fadeInUp">
            <h3 className="font-rajdhani font-bold text-2xl text-white mb-2">Your Quote is Ready!</h3>
            <p className="text-slate-400 text-sm mb-6">Our team will send a formal invoice to your WhatsApp. Please confirm via WhatsApp to complete the booking.</p>
            <div className="bg-white/5 rounded-xl p-4 mb-6 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Vehicle</span><span className="text-white">{selectedVehicle?.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Duration</span><span className="text-white">{totalHours} hrs</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Total (incl. GST)</span><span className="text-amber-400 font-bold">₹{Math.round(total).toLocaleString()}</span></div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowQuote(false)} className="flex-1 py-3 rounded-xl border border-white/20 text-slate-400 text-sm hover:text-white transition-colors">Close</button>
              <a href={`https://wa.me/919841918265?text=Quote%20Request%3A%20${selectedVehicle?.name}%2C%20${totalHours}%20hrs%20(${form.days}d)%2C%20Total%3A%20Rs${Math.round(total)}`}
                target="_blank" rel="noreferrer"
                className="flex-[2] btn-shimmer py-3 rounded-xl text-sm font-semibold text-center">
                📲 Send to WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
