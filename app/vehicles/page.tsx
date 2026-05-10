'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Filter, Search, CheckCircle, Clock, Camera } from 'lucide-react';

type VehicleStatus = 'available' | 'busy' | 'maintenance';

const galleryPhotos = [
  { src: '/vehicles/jcb-real.jpg', alt: 'JCB Backhoe Loader', type: 'JCB' },
  { src: '/vehicles/lorry-1.jpg', alt: 'Tipper Lorry 1', type: 'Lorry' },
  { src: '/vehicles/lorry-2.jpg', alt: 'Tipper Lorry 2', type: 'Lorry' },
  { src: '/vehicles/lorry-3.jpg', alt: 'Tipper Lorry 3', type: 'Lorry' },
  { src: '/vehicles/lorry-4.jpg', alt: 'Tipper Lorry 4', type: 'Lorry' },
  { src: '/vehicles/lorry-5.jpg', alt: 'Tipper Lorry 5', type: 'Lorry' },
];

const vehicles = [
  { id: 'V001', emoji: '🏗️', name: 'JCB Backhoe Loader', model: 'JCB 3CX Pro', year: 2022, rate: 1500, status: 'available' as VehicleStatus, category: 'JCB', features: ['Bucket: 0.38 m³', 'Dig Depth: 5.88m', 'Engine: 74 HP', 'Reach: 5.97m'], location: 'Coimbatore Yard' },
  { id: 'V002', emoji: '🏗️', name: 'JCB Skid Steer', model: 'JCB 330', year: 2021, rate: 1200, status: 'busy' as VehicleStatus, category: 'JCB', features: ['Op Weight: 3.6T', 'Lift Height: 2.8m', 'Engine: 55 HP', 'Capacity: 870 kg'], location: 'Tiruppur Site' },
  { id: 'V003', emoji: '⛏️', name: 'Mini Excavator', model: 'CAT 308', year: 2023, rate: 1800, status: 'available' as VehicleStatus, category: 'Excavator', features: ['Op Weight: 8T', 'Dig Depth: 3.8m', 'Engine: 47 HP', 'Arm Reach: 6.3m'], location: 'Coimbatore Yard' },
  { id: 'V004', emoji: '⛏️', name: 'Hydraulic Excavator', model: 'CAT 320D', year: 2020, rate: 2200, status: 'available' as VehicleStatus, category: 'Excavator', features: ['Op Weight: 20T', 'Dig Depth: 6.6m', 'Engine: 148 HP', 'Bucket: 1.19 m³'], location: 'Salem Depot' },
  { id: 'V005', emoji: '⛏️', name: 'Long Reach Excavator', model: 'Komatsu PC290', year: 2021, rate: 2800, status: 'maintenance' as VehicleStatus, category: 'Excavator', features: ['Op Weight: 29T', 'Max Reach: 13m', 'Engine: 183 HP', 'Dig Depth: 11m'], location: 'Coimbatore Shop' },
  { id: 'V006', emoji: '🚛', name: 'Tipper Lorry', model: 'Tata 2518 LPT', year: 2022, rate: 900, status: 'available' as VehicleStatus, category: 'Lorry', features: ['Payload: 18T', 'Volume: 12 m³', 'GVW: 25.5T', 'Engine: 251 HP'], location: 'Coimbatore Yard' },
  { id: 'V007', emoji: '🚛', name: 'Heavy Lorry', model: 'Ashok Leyland 4023', year: 2021, rate: 1100, status: 'busy' as VehicleStatus, category: 'Lorry', features: ['Payload: 23T', 'GVW: 40T', 'Engine: 230 HP', 'Cab: Tilt & Slide'], location: 'Erode Route' },
  { id: 'V008', emoji: '🚛', name: 'Mini Tipper', model: 'Mahindra Furio 11', year: 2023, rate: 700, status: 'available' as VehicleStatus, category: 'Lorry', features: ['Payload: 11T', 'Volume: 7 m³', 'GVW: 17.5T', 'Engine: 140 HP'], location: 'Tiruppur Depot' },
];

const categories = ['All', 'JCB', 'Excavator', 'Lorry'];

const statusConfig: Record<VehicleStatus, { label: string; className: string }> = {
  available: { label: '● Available', className: 'badge-available' },
  busy: { label: '● Busy', className: 'badge-busy' },
  maintenance: { label: '● Maintenance', className: 'badge-maintenance' },
};

export default function VehiclesPage() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [booked, setBooked] = useState<string | null>(null);

  const filtered = vehicles.filter(v =>
    (category === 'All' || v.category === category) &&
    (v.name.toLowerCase().includes(search.toLowerCase()) || v.model.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-12 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Our Fleet</p>
        <h1 className="font-rajdhani font-bold text-5xl text-white mb-4">Vehicles <span className="gradient-text">Available</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto">Browse our modern, well-maintained fleet. Real-time availability status. Book instantly.</p>
      </div>

      {/* Available / Busy counter */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {(['available', 'busy', 'maintenance'] as VehicleStatus[]).map(s => (
          <div key={s} className="glass rounded-xl p-4 text-center">
            <div className={`text-2xl font-bold font-rajdhani`}>
              {vehicles.filter(v => v.status === s).length}
            </div>
            <div className="text-sm capitalize mt-1" style={{ color: s === 'available' ? '#10b981' : s === 'busy' ? '#ef4444' : '#f59e0b' }}>
              {s}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search vehicles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9 w-full"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Filter size={16} className="text-slate-500 self-center" />
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                category === c ? 'bg-amber-400 text-black' : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((v, i) => (
          <div key={v.id} className="glass rounded-2xl p-5 card-hover animate-fadeInUp flex flex-col" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="text-5xl text-center mb-3">{v.emoji}</div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-white text-sm">{v.name}</h3>
                <p className="text-slate-500 text-xs">{v.model} • {v.year}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[v.status].className}`}>
                {statusConfig[v.status].label}
              </span>
            </div>
            <div className="text-xs text-slate-500 mb-3 flex items-center gap-1">
              <span>📍</span> {v.location}
            </div>
            <ul className="space-y-1 mb-4 flex-1">
              {v.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />{f}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/10">
              <span className="text-amber-400 font-bold">₹{v.rate.toLocaleString()}/hr</span>
              {booked === v.id
                ? <span className="flex items-center gap-1 text-green-400 text-sm font-medium"><CheckCircle size={14} /> Requested!</span>
                : v.status === 'available'
                  ? <button onClick={() => setBooked(v.id)} className="btn-shimmer px-3 py-1.5 rounded-lg text-xs font-semibold">
                      Book Now
                    </button>
                  : <span className="flex items-center gap-1 text-slate-500 text-xs"><Clock size={12} /> Unavailable</span>
              }
            </div>
            <div className="text-xs text-slate-600 mt-2 text-center">{v.id}</div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <div className="text-6xl mb-4">🔍</div>
          <p>No vehicles found for your search.</p>
        </div>
      )}

      {/* Booking note */}
      {booked && (
        <div className="fixed bottom-24 right-6 glass rounded-xl p-4 max-w-xs animate-fadeInUp border border-green-500/30">
          <p className="text-green-400 font-medium text-sm">✅ Booking request noted!</p>
          <p className="text-slate-400 text-xs mt-1">We&apos;ll confirm via WhatsApp within 30 minutes.</p>
          <a href="https://wa.me/919841918265" target="_blank" rel="noreferrer"
            className="btn-shimmer text-xs px-3 py-1.5 rounded-lg mt-3 inline-block">
            Confirm on WhatsApp
          </a>
        </div>
      )}

      {/* Vehicle Gallery Section */}
      <div className="mt-20">
        <div className="flex items-center justify-between mb-8 cursor-pointer group">
          <h2 className="font-rajdhani font-bold text-3xl text-white flex items-center gap-3">
            <Camera className="text-amber-400 group-hover:animate-pulse" size={28} />
            Fleet Gallery
          </h2>
          <span className="text-sm text-amber-400 font-semibold tracking-wider uppercase">Real Vehicles</span>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryPhotos.map((photo, index) => (
            <div key={index} className="glass p-2 rounded-2xl overflow-hidden card-hover animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative h-64 w-full rounded-xl overflow-hidden group">
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <span className="px-2 py-1 rounded bg-amber-400 text-black font-bold text-xs mb-1 inline-block">{photo.type}</span>
                    <p className="text-white font-medium text-sm">{photo.alt}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full booking form link */}
      <div className="text-center mt-20 glass rounded-2xl p-8">
        <h3 className="font-rajdhani font-bold text-2xl text-white mb-2">Need a Custom Quote?</h3>
        <p className="text-slate-400 text-sm mb-6">Tell us your project scope and we&apos;ll calculate the most cost-effective solution.</p>
        <Link href="/estimator" className="btn-shimmer px-6 py-3 rounded-xl font-semibold text-sm inline-block">
          Open Cost Estimator
        </Link>
      </div>
    </div>
  );
}
