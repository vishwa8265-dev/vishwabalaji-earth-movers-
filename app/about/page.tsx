import { Target, Eye, Heart, Award, Users, Clock, Shield } from 'lucide-react';

const team = [
  { name: 'Udhaya Raja P', role: 'Founder & CEO', exp: '15+ yrs', image: '/founder-1.jpg' },
  { name: 'Vishwa', role: 'Secretary', exp: 'Operations Head', image: '/vishwa-real.jpg' },
  { name: 'Balaji', role: 'Secretary', exp: 'Fleet Management', image: '/balaji-real.jpg' },
];

const milestones = [
  { year: '2008', event: 'Founded with a single JCB in Coimbatore' },
  { year: '2011', event: 'Expanded to 10 vehicles and entered Tiruppur region' },
  { year: '2015', event: 'Completed 100th major project — Salem highway extension' },
  { year: '2018', event: 'Introduced digital tracking and client portal' },
  { year: '2021', event: 'Fleet expanded to 50 vehicles across Tamil Nadu' },
  { year: '2024', event: 'Launched GPS live tracking and automatic invoicing' },
];

const values = [
  { icon: Target, title: 'Precision', desc: 'We bring military-grade precision to every dig, every level, every load.' },
  { icon: Heart, title: 'Commitment', desc: 'Your project deadline is our deadline. We never miss it.' },
  { icon: Shield, title: 'Safety First', desc: 'Certified operators and full insurance on every job site.' },
  { icon: Award, title: 'Excellence', desc: '15+ years of consistently outstanding results for our clients.' },
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Our Story</p>
        <h1 className="font-rajdhani font-bold text-5xl md:text-6xl text-white mb-6">
          About <span className="gradient-text">Vishwabalaji</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
          From a single JCB in 2008 to a fleet of 50+ machines today — we&apos;ve built Tamil Nadu&apos;s most trusted earth moving company, one project at a time.
        </p>
      </div>

      {/* Hero image strip */}
      <div className="glass rounded-3xl p-10 mb-16 animate-fadeInUp relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/office-real.jpg" alt="Vishwabalaji Office Exterior" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-blue-900/40" />
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <h2 className="font-rajdhani font-bold text-3xl text-white mb-4">Who We Are</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Vishwabalaji Earth Movers is a premier earth moving company based in Coimbatore, Tamil Nadu. We specialize in JCB services, heavy excavation, lorry transportation, and comprehensive site preparation for residential, commercial, and infrastructure projects.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Our team of 100+ skilled professionals, including certified machine operators, site supervisors, and project managers, ensures every project is completed on time, within budget, and to the highest standards.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, label: '100+ Staff', sub: 'Trained professionals' },
              { icon: Clock, label: '24/7 Service', sub: 'Always available' },
              { icon: Award, label: '500+ Projects', sub: 'Successfully delivered' },
              { icon: Shield, label: 'Fully Insured', sub: 'All vehicles & operations' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 text-center">
                <item.icon className="text-amber-400 mx-auto mb-2" size={22} />
                <div className="text-white font-semibold text-sm">{item.label}</div>
                <div className="text-slate-500 text-xs mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission / Vision */}
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {[
          { icon: Target, title: 'Our Mission', color: 'amber', text: 'To deliver world-class earth moving services with unmatched precision, safety, and efficiency — enabling our clients to build their dreams on solid ground.' },
          { icon: Eye, title: 'Our Vision', color: 'blue', text: 'To be South India\'s most trusted and technologically advanced earth moving company, setting new standards for quality, transparency, and client satisfaction.' },
        ].map((item, i) => (
          <div key={i} className="glass rounded-2xl p-8 card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
            <item.icon className="text-amber-400 mb-4" size={32} />
            <h3 className="font-rajdhani font-bold text-2xl text-white mb-4">{item.title}</h3>
            <p className="text-slate-400 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="font-rajdhani font-bold text-3xl text-white text-center mb-10 section-title inline-block w-full text-center">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center card-hover animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-14 h-14 rounded-2xl bg-amber-400/20 flex items-center justify-center mx-auto mb-4">
                <v.icon className="text-amber-400" size={24} />
              </div>
              <h4 className="font-semibold text-white mb-2">{v.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-16">
        <h2 className="font-rajdhani font-bold text-3xl text-white text-center mb-10">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 via-amber-400/50 to-transparent" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={i} className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                  <div className="glass rounded-xl p-4 inline-block animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="text-amber-400 font-rajdhani font-bold text-2xl">{m.year}</div>
                    <p className="text-slate-300 text-sm mt-1">{m.event}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-amber-400 border-2 border-amber-900 z-10" />
                <div className="md:hidden pl-12 animate-fadeInUp">
                  <div className="glass rounded-xl p-4">
                    <div className="text-amber-400 font-rajdhani font-bold text-xl">{m.year}</div>
                    <p className="text-slate-300 text-sm mt-1">{m.event}</p>
                  </div>
                </div>
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'pl-12' : 'pr-12'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Founders */}
      <div>
        <h2 className="font-rajdhani font-bold text-3xl text-white text-center mb-10">Leadership Team</h2>
        <div className="flex flex-col sm:flex-row gap-8 justify-center flex-wrap">
          {team.map((member, i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center card-hover animate-fadeInUp max-w-[300px] w-full" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-amber-400/20 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-semibold text-xl text-white">{member.name}</h4>
              <div className="text-amber-400 font-medium text-sm mt-1 mb-2">{member.role}</div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {member.role === 'Founder & CEO' 
                  ? `Leading Vishwabalaji Earth Movers with ${member.exp} of expertise in driving infrastructure development.`
                  : `Managing ${member.exp} and ensuring seamless service delivery for every project.`}
              </p>
              <div className="flex justify-center gap-3">
                <a href={member.name === 'Udhaya Raja P' ? "tel:+919841918265" : member.name === 'Vishwa' ? "tel:+919384693808" : "tel:+919600069405"} className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-400/20 text-slate-400 hover:text-amber-400 flex items-center justify-center transition-all">
                  📞
                </a>
                <a href={member.name === 'Udhaya Raja P' ? "https://wa.me/919841918265" : member.name === 'Vishwa' ? "https://wa.me/919384693808" : "https://wa.me/919600069405"} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-green-500/20 text-slate-400 hover:text-green-400 flex items-center justify-center transition-all">
                  💬
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
