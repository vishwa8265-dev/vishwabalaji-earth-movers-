'use client';
import { useState } from 'react';

type Category = 'All' | 'Excavation' | 'Transport' | 'Foundation' | 'Road Work';

const galleryItems = [
  { id: 1, title: 'OMR Tech Park Expansion', location: 'OMR, Chennai', date: 'Jan 2026', category: 'Excavation' as Category, beforeEmoji: '🪨', afterEmoji: '🏗️', desc: 'Cleared 2.5 acres for Phase 2 expansion. 800 loads of soil transported.', website: 'https://omr.viswhabalaji.com' },
  { id: 2, title: 'Commercial Building Foundation', location: 'Guindy', date: 'Feb 2026', category: 'Foundation' as Category, beforeEmoji: '🌱', afterEmoji: '🏛️', desc: '15m deep foundation pit for 10-story commercial complex.', website: 'https://guindy.vishwabalaji.com' },
  { id: 3, title: 'Bypass Road Sub-base', location: 'Tambaram', date: 'Dec 2025', category: 'Road Work' as Category, beforeEmoji: '🛤️', afterEmoji: '🚧', desc: '3.2km stretch graded and sub-base completed in 18 days.', website: 'https://tambaram.vishwabalaji.com' },
  { id: 4, title: 'Material Transport', location: 'Sriperumbudur', date: 'Nov 2025', category: 'Transport' as Category, beforeEmoji: '⛰️', afterEmoji: '🚛', desc: '1,200 loads of granite aggregate transported to factory site.', website: 'https://sriperumbudur.vishwabalaji.com' },
  { id: 5, title: 'Industrial Plot Leveling', location: 'Oragadam', date: 'Oct 2025', category: 'Excavation' as Category, beforeEmoji: '🌳', afterEmoji: '🏭', desc: '5-acre industrial plot cleared and leveled for EV plant.', website: 'https://oragadam.vishwabalaji.com' },
  { id: 6, title: 'Drainage Canal Excavation', location: 'Velachery', date: 'Sep 2025', category: 'Foundation' as Category, beforeEmoji: '🌾', afterEmoji: '💧', desc: '1.8km stormwater drain canal excavated before monsoon.', website: 'https://velachery.vishwabalaji.com' },
  { id: 7, title: 'Township Preparation', location: 'Porur', date: 'Aug 2025', category: 'Excavation' as Category, beforeEmoji: '🪨', afterEmoji: '🏘️', desc: '12-acre township site preparation including internal roads.', website: 'https://porur.vishwabalaji.com' },
  { id: 8, title: 'Bridge Embankment', location: 'Pallavaram', date: 'Jul 2025', category: 'Road Work' as Category, beforeEmoji: '🌊', afterEmoji: '🌉', desc: 'Earthwork for 400m flyover approach with embankment filling.', website: 'https://pallavaram.vishwabalaji.com' },
  { id: 9, title: 'School Ground Leveling', location: 'Chromepet', date: 'Jun 2025', category: 'Excavation' as Category, beforeEmoji: '🌿', afterEmoji: '🏫', desc: '2-acre school ground leveled, proper drainage graded.', website: 'https://chromepet.vishwabalaji.com' },
];

const categories: Category[] = ['All', 'Excavation', 'Transport', 'Foundation', 'Road Work'];

export default function GalleryPage() {
  const [cat, setCat] = useState<Category>('All');
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);
  const [view, setView] = useState<'before' | 'after'>('after');

  const filtered = cat === 'All' ? galleryItems : galleryItems.filter(g => g.category === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-12 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Our Work</p>
        <h1 className="font-rajdhani font-bold text-5xl text-white mb-4">Project <span className="gradient-text">Gallery</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto">See the transformation. Before & after documentation of every project we complete.</p>
      </div>

      {/* Category Filter */}
      <div className="glass rounded-2xl p-3 flex flex-wrap gap-2 justify-center mb-8">
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
              cat === c ? 'bg-amber-400 text-black' : 'text-slate-400 hover:text-amber-400 hover:bg-white/5'
            }`}>
            {c}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, i) => (
          <div key={item.id}
            onClick={() => { setSelected(item); setView('after'); }}
            className="glass rounded-2xl overflow-hidden card-hover cursor-pointer group animate-fadeInUp"
            style={{ animationDelay: `${i * 0.05}s` }}>
            {/* Before/After visual */}
            <div className="relative h-52 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">{item.afterEmoji}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">After Completion</div>
              </div>
              <div className="absolute top-3 left-3">
                <span className="px-2 py-1 rounded-full bg-amber-400/20 text-amber-400 text-xs border border-amber-400/30">{item.category}</span>
              </div>
              <div className="absolute top-3 right-3 text-xs text-slate-500">{item.date}</div>
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-slate-500 mb-3">📍 {item.location}</p>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
          <div className="glass rounded-3xl max-w-lg w-full p-8 animate-fadeInUp" onClick={e => e.stopPropagation()}>
            {/* Toggle */}
            <div className="flex gap-2 mb-6">
              {(['before', 'after'] as const).map(v => (
                <button key={v} onClick={() => setView(v)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
                    view === v ? 'bg-amber-400 text-black' : 'bg-white/5 text-slate-400'
                  }`}>
                  {v} Photo
                </button>
              ))}
            </div>

            {/* Image Placeholder */}
            <div className="h-52 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center mb-6 relative overflow-hidden">
              <div className="text-center">
                <div className="text-8xl mb-3">{view === 'before' ? selected.beforeEmoji : selected.afterEmoji}</div>
                <div className="text-slate-400 text-sm">{view === 'before' ? 'Before Work' : 'After Completion'}</div>
              </div>
              <div className="absolute top-3 right-3 px-2 py-1 bg-black/40 rounded-full text-xs text-white">
                {view === 'before' ? '📷 Before' : '✅ After'}
              </div>
            </div>

            <h2 className="font-rajdhani font-bold text-2xl text-white mb-2">{selected.title}</h2>
            <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
              <span>📍 {selected.location}</span>
              <span>📅 {selected.date}</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 text-xs">{selected.category}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{selected.desc}</p>
            <div className="flex gap-3">
              <a href={selected.website} target="_blank" rel="noreferrer" title="View Project Details Website"
                className="flex-[2] btn-shimmer py-3 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 text-center">
                🌐 View Project Site
              </a>
              <button onClick={() => setSelected(null)}
                className="flex-1 bg-white/5 hover:bg-white/10 py-3 rounded-xl font-semibold text-sm text-slate-300 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="glass rounded-2xl p-8 mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { value: '500+', label: 'Projects Completed' },
          { value: '1,200+', label: 'Before/After Photos' },
          { value: '50+', label: 'Active Projects' },
          { value: '100%', label: 'Photo Documentation' },
        ].map((s, i) => (
          <div key={i}>
            <div className="font-rajdhani font-bold text-3xl gradient-text">{s.value}</div>
            <div className="text-slate-400 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
