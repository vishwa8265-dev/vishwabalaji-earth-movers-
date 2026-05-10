import Link from 'next/link';
import { CheckCircle, Clock, ArrowRight } from 'lucide-react';

const services = [
  {
    emoji: '🏗️', title: 'JCB Services', category: 'Excavation',
    desc: 'Versatile JCB backhoe loaders for all types of digging, loading, and earthwork tasks.',
    features: ['Foundation digging', 'Trench excavation', 'Material loading', 'Road cutting', 'Drain construction'],
    rate: '₹1,200 – ₹1,800/hr', duration: 'Minimum 4 hrs',
  },
  {
    emoji: '⛏️', title: 'Excavation Services', category: 'Excavation',
    desc: 'Heavy-duty excavators for large-scale earthmoving, deep excavation, and demolition works.',
    features: ['Deep basement excavation', 'Hillside cutting', 'Canal digging', 'Bridge foundation', 'Slope stabilization'],
    rate: '₹1,800 – ₹2,800/hr', duration: 'Minimum 6 hrs',
  },
  {
    emoji: '🚛', title: 'Lorry Transport', category: 'Transport',
    desc: 'Fleet of tippers and lorries for transporting soil, sand, gravel, and construction materials.',
    features: ['Soil disposal', 'Material delivery', 'Debris clearance', 'Sand & aggregate supply', 'Long-distance haulage'],
    rate: '₹700 – ₹1,200/hr', duration: 'Minimum 4 hrs',
  },
  {
    emoji: '🏔️', title: 'Land Leveling & Grading', category: 'Preparation',
    desc: 'Precision grading and leveling to prepare sites for construction, agriculture, or landscaping.',
    features: ['Topography leveling', 'Slope correction', 'Drainage preparation', 'Compaction', 'Agricultural land prep'],
    rate: '₹1,500 – ₹2,500/hr', duration: 'Minimum 6 hrs',
  },
  {
    emoji: '🚧', title: 'Road Construction Works', category: 'Infrastructure',
    desc: 'Sub-base preparation, embankment construction, and road-widening earthwork.',
    features: ['Sub-grade preparation', 'Embankment filling', 'Culvert digging', 'Road widening', 'Shoulder grading'],
    rate: '₹1,500 – ₹2,200/hr', duration: 'Project based',
  },
  {
    emoji: '🏘️', title: 'Site Clearance', category: 'Preparation',
    desc: 'Complete site preparation including clearing, grubbing, leveling, and debris removal.',
    features: ['Vegetation clearing', 'Stump removal', 'Old structure demolition', 'Debris hauling', 'Final cleanup'],
    rate: '₹1,200 – ₹2,000/hr', duration: 'Minimum 4 hrs',
  },
  {
    emoji: '🏗️', title: 'Foundation Work', category: 'Construction',
    desc: 'Precision excavation for building foundations, piling pits, and underground structures.',
    features: ['Residential foundations', 'Industrial foundation pits', 'Pile cap digging', 'Retaining walls', 'Basement cutting'],
    rate: '₹1,500 – ₹2,500/hr', duration: 'Project based',
  },
  {
    emoji: '💧', title: 'Drainage & Irrigation', category: 'Infrastructure',
    desc: 'Excavation and construction for drainage channels, irrigation canals, and stormwater systems.',
    features: ['Open drain construction', 'Irrigation canal digging', 'Culvert installation', 'Stormwater piping', 'Retention pond'],
    rate: '₹1,200 – ₹2,000/hr', duration: 'Minimum 6 hrs',
  },
];

const categories = ['All', 'Excavation', 'Transport', 'Preparation', 'Infrastructure', 'Construction'];

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">What We Offer</p>
        <h1 className="font-rajdhani font-bold text-5xl md:text-6xl text-white mb-4">
          Our <span className="gradient-text">Services</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Comprehensive earth moving services from small residential projects to large infrastructure works — backed by 15 years of experience.
        </p>
      </div>

      {/* Service Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
        {services.map((svc, i) => (
          <div key={i} className="glass rounded-2xl p-6 card-hover animate-fadeInUp flex flex-col" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="text-4xl mb-4">{svc.emoji}</div>
            <div className="inline-block px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 text-xs mb-3">{svc.category}</div>
            <h3 className="font-semibold text-white text-lg mb-2">{svc.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">{svc.desc}</p>
            <ul className="space-y-2 flex-1 mb-5">
              {svc.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle size={12} className="text-amber-400 flex-shrink-0" />{f}
                </li>
              ))}
            </ul>
            <div className="border-t border-white/10 pt-4 mt-auto">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-amber-400 font-semibold">{svc.rate}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock size={11} /> {svc.duration}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Process */}
      <div className="mb-16">
        <h2 className="font-rajdhani font-bold text-3xl text-white text-center mb-10">How It Works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Request a Quote', desc: 'Fill our estimator or WhatsApp us with your project details.' },
            { step: '02', title: 'Site Inspection', desc: 'Our team visits the site to assess scope and provide final pricing.' },
            { step: '03', title: 'Work Begins', desc: 'Machines mobilized, work tracked with GPS and hourly logs.' },
            { step: '04', title: 'Invoice & Done', desc: 'Automatic invoice generated on completion. Pay securely.' },
          ].map((step, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center card-hover animate-fadeInUp relative" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="font-rajdhani font-bold text-5xl gradient-text mb-3">{step.step}</div>
              <h4 className="font-semibold text-white mb-2">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              {i < 3 && <ArrowRight size={20} className="text-amber-400/40 absolute -right-3 top-1/2 -translate-y-1/2 hidden lg:block" />}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="glass rounded-3xl p-10 text-center animate-pulse-glow">
        <h2 className="font-rajdhani font-bold text-3xl text-white mb-4">Ready to Book a Service?</h2>
        <p className="text-slate-400 mb-6">Use our cost estimator or reach us directly — we respond within 30 minutes.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/estimator" className="btn-shimmer px-6 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2">
            Get Free Estimate <ArrowRight size={16} />
          </Link>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"
            className="px-6 py-3 rounded-xl font-semibold text-sm bg-green-500 hover:bg-green-400 text-white transition-all inline-flex items-center gap-2">
            📲 WhatsApp Now
          </a>
        </div>
      </div>
    </div>
  );
}
