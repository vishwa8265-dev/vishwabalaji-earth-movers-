'use client';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-16 animate-fadeInUp">
        <p className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Get In Touch</p>
        <h1 className="font-rajdhani font-bold text-5xl text-white mb-4">Contact <span className="gradient-text">Us</span></h1>
        <p className="text-slate-400 max-w-xl mx-auto">Available 24/7. Reach us by phone, WhatsApp, or fill the form and we&apos;ll respond within 30 minutes.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-5">
          {[
            { icon: Phone, label: 'Founder (Udhaya Raja)', value: '+91 98419 18265\n+91 81444 93808', href: 'tel:+919841918265', sub: 'Primary Contact' },
            { icon: Phone, label: 'Secretaries', value: 'Vishwa: +91 93846 93808\nBalaji: +91 96000 69405', href: 'tel:+919384693808', sub: 'Operations & Booking' },
            { icon: Phone, label: 'Drivers / Field', value: '+91 93699 19166\n+91 93801 70531\n+91 91761 42352', href: 'tel:+919369919166', sub: 'On-site coordination' },
            { icon: MapPin, label: 'Head Office', value: 'Cowl Bazzar to Pallavaram Main Road\nPozhichalur, Chennai – 600074', href: '#map', sub: 'Vehicle Standing Point: Office Backside' },
            { icon: Clock, label: 'Working Hours', value: '24/7 Availability\nDay Shift & Night Shift', href: '#', sub: 'Including weekends' },
          ].map((c, i) => (
            <a key={i} href={c.href}
              className="glass rounded-2xl p-5 flex items-start gap-4 card-hover block animate-fadeInUp"
              style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center flex-shrink-0">
                <c.icon size={18} className="text-amber-400" />
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{c.label}</div>
                <div className="text-white text-sm font-medium whitespace-pre-line">{c.value}</div>
                <div className="text-slate-500 text-xs mt-1">{c.sub}</div>
              </div>
            </a>
          ))}

          {/* WhatsApp CTA */}
          <a href="https://wa.me/919841918265?text=Hello%2C%20I%27d%20like%20to%20book%20a%20service."
            target="_blank" rel="noreferrer"
            className="w-full btn-shimmer py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 block text-center animate-fadeInUp">
            📲 WhatsApp Us Now
          </a>
        </div>

        {/* Form + Map */}
        <div className="lg:col-span-3 space-y-6">
          {/* Contact Form */}
          <div className="glass rounded-2xl p-8 animate-fadeInRight">
            <h2 className="font-rajdhani font-bold text-2xl text-white mb-6">Send an Enquiry</h2>
            {sent ? (
              <div className="text-center py-10">
                <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
                <h3 className="font-semibold text-white text-lg mb-2">Message Sent!</h3>
                <p className="text-slate-400 text-sm">We&apos;ll get back to you within 30 minutes via phone or WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1.5">Your Name *</label>
                    <input required className="input-field" placeholder="e.g. Ramesh Kumar"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1.5">Phone Number *</label>
                    <input required type="tel" className="input-field" placeholder="+91 98765 XXXXX"
                      value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1.5">Email Address</label>
                  <input type="email" className="input-field" placeholder="your@email.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1.5">Service Needed *</label>
                  <select required className="input-field"
                    value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                    <option value="">-- Select a service --</option>
                    <option>JCB Services</option>
                    <option>Excavation</option>
                    <option>Lorry Transport</option>
                    <option>Land Leveling</option>
                    <option>Road Work</option>
                    <option>Site Clearance</option>
                    <option>Foundation Work</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1.5">Project Details</label>
                  <textarea className="input-field resize-none" rows={4} placeholder="Describe your project — location, scope, timeline..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="w-full btn-shimmer py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
                  <Send size={16} /> Send Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Map Placeholder */}
          <div id="map" className="map-container h-64 animate-fadeInRight flex items-center justify-center delay-200">
            <div className="text-center p-4">
              <div className="text-6xl mb-3">📍</div>
              <p className="text-slate-300 font-semibold text-lg">Vishwabalaji Earth Movers</p>
              <p className="text-slate-500 text-sm mt-1">Cowl Bazzar to Pallavaram Main Road, Pozhichalur, Chennai</p>
              <a href="https://maps.google.com/?q=Pozhichalur+Chennai" target="_blank" rel="noreferrer"
                className="mt-3 text-amber-400 text-sm hover:underline inline-block font-medium">
                Open in Google Maps →
              </a>
            </div>
            {/* Grid overlay for map feel */}
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>

          {/* Standing Points */}
          <div className="glass rounded-2xl p-6 animate-fadeInRight delay-300">
            <h3 className="font-semibold text-white mb-4">Vehicle Standing Points</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { location: 'Head Office', desc: 'Yard Backside', available: 'JCBs & Lorries' },
                { location: 'Pozhichalur Center', desc: 'Main Road', available: 'Excavators' },
              ].map((b, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-3">
                  <div className="font-semibold text-white text-sm">{b.location}</div>
                  <div className="text-xs text-amber-400 mb-1">{b.desc}</div>
                  <div className="text-slate-400 text-xs">{b.available}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
