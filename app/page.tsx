import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Star, Shield, Truck, Wrench, Phone, CheckCircle, TrendingUp, Users, Award } from 'lucide-react';
import HourlyCalculator from '@/components/HourlyCalculator';

const stats = [
  { value: '500+', label: 'Projects Done', icon: Award },
  { value: '15+', label: 'Years Experience', icon: TrendingUp },
  { value: '50+', label: 'Fleet Vehicles', icon: Truck },
  { value: '200+', label: 'Happy Clients', icon: Users },
];

const services = [
  { icon: '🏗️', title: 'JCB Services', desc: 'Precision excavation for foundations, trenches, and site prep.', href: '/services' },
  { icon: '🚛', title: 'Lorry Transport', desc: 'Bulk material hauling — sand, gravel, construction debris.', href: '/services' },
  { icon: '⛏️', title: 'Excavation', desc: 'Heavy duty excavators for large-scale earthworks.', href: '/services' },
  { icon: '🏔️', title: 'Land Leveling', desc: 'Precise grading and leveling for construction sites.', href: '/services' },
  { icon: '🚧', title: 'Road Works', desc: 'Sub-base preparation and road construction earthworks.', href: '/services' },
  { icon: '🏠', title: 'Foundation Work', desc: 'Deep foundation digging for buildings and structures.', href: '/services' },
];

const whyUs = [
  { icon: Clock, title: '24/7 Availability', desc: 'Round-the-clock service, including weekends and holidays.' },
  { icon: Shield, title: 'Fully Insured', desc: 'All vehicles and operations are fully insured for your peace of mind.' },
  { icon: Star, title: 'Skilled Operators', desc: 'Experienced, certified machine operators on every job.' },
  { icon: Wrench, title: 'Well Maintained Fleet', desc: 'Regular serviced machines for zero downtime on your project.' },
];

const testimonials = [
  { name: 'Ramesh Kumar', location: 'Coimbatore', text: 'Excellent service! The JCB team was punctual and completed the excavation in record time.', rating: 5 },
  { name: 'Priya Srinivasan', location: 'Tirur', text: 'Very professional. Crystal-clear invoices and their tracking system kept me updated throughout.', rating: 5 },
  { name: 'Murugan Enterprises', location: 'chennai', text: 'We use Vishwabalaji for all our construction sites. Reliable fleet and competitive pricing.', rating: 5 },
];

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <Image src="/hero.png" alt="Vishwabalaji Earth Movers at work" fill className="object-cover object-center" priority />
        <div className="hero-overlay absolute inset-0" />
        
        {/* Dynamic Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 w-full">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 animate-fadeInLeft text-center lg:text-left">
              <span className="inline-flex px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-400 text-sm font-bold mb-6 tracking-wide shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                🏆 Chennai&apos;s Trusted Earth Movers
              </span>
              <h1 className="font-rajdhani font-black text-5xl md:text-7xl lg:text-8xl leading-none mb-6">
                <span className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] tracking-tight">VISHWABALAJI</span>
                <br />
                <span className="gradient-text drop-shadow-[0_0_15px_rgba(245,158,11,0.4)] tracking-tight">EARTH MOVERS</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium">
                Professional JCB, Excavator &amp; Lorry services based in Chennai.
                Budget-friendly ₹1000/hr, advanced GPS tracking, and unparalleled safety standards.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link href="/estimator" className="btn-shimmer px-8 py-4 rounded-xl font-bold text-base flex items-center gap-2">
                  View Pricing <ArrowRight size={18} />
                </Link>
                <Link href="/gallery" className="px-8 py-4 rounded-xl font-semibold text-base border-2 border-white/20 text-white hover:border-amber-400 hover:text-amber-400 hover:bg-amber-400/10 transition-all flex items-center gap-2">
                  Finished Sites <Award size={18} />
                </Link>
              <a href="https://wa.me/919841918265" target="_blank" rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl font-bold text-base bg-green-500 hover:bg-green-400 text-white transition-all flex items-center gap-2 shadow-[0_4px_20px_rgba(34,197,94,0.4)] hover:shadow-[0_6px_30px_rgba(34,197,94,0.6)] hover:-translate-y-1">
                📲 WhatsApp Book
              </a>
            </div>
          </div>
        </div>
      </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-px h-12 bg-gradient-to-b from-amber-400 to-transparent mx-auto" />
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-[#050e1f]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-6 text-center card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <stat.icon className="text-amber-400 mx-auto mb-3" size={28} />
                <div className="font-rajdhani font-bold text-4xl gradient-text">{stat.value}</div>
                <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">What We Do</p>
          <h2 className="font-rajdhani font-bold text-4xl md:text-5xl text-white section-title inline-block">Our Services</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">From small excavation to large-scale infrastructure projects, we handle it all with precision and professionalism.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <Link key={i} href={svc.href}
              className="glass rounded-2xl p-7 card-hover group animate-fadeInUp"
              style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-4xl mb-4">{svc.icon}</div>
              <h3 className="font-semibold text-lg text-white mb-2 group-hover:text-amber-400 transition-colors">{svc.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{svc.desc}</p>
              <div className="flex items-center gap-2 text-amber-400 text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-20 bg-[#050e1f]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Why Choose Us</p>
              <h2 className="font-rajdhani font-bold text-4xl text-white mb-6">Built on Trust,<br /><span className="gradient-text">Driven by Precision</span></h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                With over 15 years of experience in the earth moving industry, Vishwabalaji Earth Movers has built a reputation for reliability, quality, and competitive pricing across Tamil Nadu.
              </p>
              <ul className="space-y-3 mb-8">
                {['GPS tracked vehicles for real-time visibility', 'Hourly billing with transparent invoices', 'Dedicated project managers', 'Before & after photo documentation'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle size={16} className="text-amber-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-shimmer px-6 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2">
                About Our Company <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {whyUs.map((item, i) => (
                <div key={i} className="glass rounded-2xl p-6 card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                  <item.icon className="text-amber-400 mb-3" size={24} />
                  <h4 className="font-semibold text-white mb-2 text-sm">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING SLABS ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Budget Friendly</p>
          <h2 className="font-rajdhani font-black text-4xl md:text-5xl text-white section-title inline-block">Transparent Pricing</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">We offer competitive flat-rate pricing based on the total hours required for your project.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { hours: '3 to 5 Hours', price: '₹3,600', icon: '⏱️', desc: 'Perfect for quick leveling, minor excavation, and small site clearance.' },
            { hours: '5+ Hours', price: '₹5,600', icon: '🏗️', desc: 'Ideal for medium-sized foundation works and material transport.', popular: true },
            { hours: '8+ Hours', price: '₹1,000/hr', icon: '🏢', desc: 'Flat per-hour billing for large construction and infrastructure projects.' },
          ].map((slab, i) => (
             <div key={i} className={`glass rounded-3xl p-8 card-hover relative flex flex-col items-center text-center animate-fadeInUp ${slab.popular ? 'border-amber-400/50 shadow-[0_0_30px_rgba(245,158,11,0.15)]' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
               {slab.popular && <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-amber-400 text-black text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">Most Popular</div>}
               <div className="text-4xl mb-4">{slab.icon}</div>
               <h3 className="font-rajdhani font-bold text-2xl text-white mb-2">{slab.hours}</h3>
               <div className="font-black text-4xl gradient-text mb-4">{slab.price}</div>
               <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{slab.desc}</p>
               <Link href="/estimator" className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${slab.popular ? 'btn-shimmer' : 'bg-white/10 hover:bg-white/20 text-white'}`}>Calculate Cost</Link>
             </div>
          ))}
        </div>
      </section>

      {/* ── SAFETY & TRACKING ── */}
      <section className="py-20 bg-[#050e1f] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              {[
                { title: 'GPS Tracking', desc: 'Real-time location tracking for all vehicles', emoji: '🛰️' },
                { title: 'Enquiry System', desc: 'Digital portal for instantaneous booking quotes', emoji: '💻' },
                { title: 'Fire Safety', desc: 'Extinguishers equipped in every machinery cabin', emoji: '🧯' },
                { title: 'First Aid Protocols', desc: 'Mandatory medical kits and trained operators', emoji: '🩺' },
              ].map((item, i) => (
                <div key={i} className="glass rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h4 className="font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-amber-400 text-sm font-bold tracking-widest uppercase mb-2">Technology & Safety</p>
              <h2 className="font-rajdhani font-black text-4xl md:text-5xl text-white mb-6">Next-Gen Fleet <span className="gradient-text">Management</span></h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                We believe in complete transparency and absolute safety. Every vehicle in our fleet is equipped with advanced GPS tracking systems, allowing clients to monitor progress in real-time. 
                <br/><br/>
                Our rigorous safety protocols ensure that all machines have fire extinguishers, first aid kits, and are operated by certified professionals adhering to strict safety guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FUTURE PLANS ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent pointer-events-none" />
          <div className="text-center max-w-3xl mx-auto relative z-10">
            <div className="w-16 h-16 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center text-2xl mx-auto mb-6">🚀</div>
            <h2 className="font-rajdhani font-black text-4xl text-white mb-6">Moving Towards the Future</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              At Vishwabalaji Earth Movers, we are continuously expanding. Our future roadmap includes adding automated drone site-surveying, integrating AI-driven fuel analytics, and expanding our fleet with eco-friendly electric loaders to reduce our carbon footprint across Chennai infrastructure projects.
            </p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-[#050e1f]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Reviews</p>
            <h2 className="font-rajdhani font-bold text-4xl text-white section-title inline-block">What Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass rounded-2xl p-7 card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="#f59e0b" className="text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{t.name}</div>
                    <div className="text-slate-500 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="glass rounded-3xl p-12 text-center relative overflow-hidden animate-pulse-glow">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent pointer-events-none" />
          <h2 className="font-rajdhani font-bold text-4xl md:text-5xl text-white mb-4 relative z-10">
            Ready to Start Your Project?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto text-lg relative z-10">
            Get a free cost estimate in minutes. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link href="/estimator" className="btn-shimmer px-8 py-4 rounded-xl font-bold text-base inline-flex items-center gap-2">
              Cost Estimator <ArrowRight size={18} />
            </Link>
            <a href="tel:+919841918265" className="px-8 py-4 rounded-xl font-bold border border-white/20 text-white hover:border-amber-400 hover:text-amber-400 transition-all inline-flex items-center gap-2">
              <Phone size={18} /> Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
