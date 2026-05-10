import Link from 'next/link';
import { Phone, MapPin, Mail, Facebook, Instagram, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050e1f] border-t border-amber-400/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="font-rajdhani font-black text-3xl text-white drop-shadow-md mb-2">VISHWABALAJI</div>
            <div className="text-sm font-bold text-amber-400 tracking-widest uppercase mb-4">Earth Movers</div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Professional earth moving services across Tamil Nadu. JCB, excavators, lorries — available 24/7.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400/20 flex items-center justify-center transition-colors">
                <Facebook size={16} className="text-slate-400 hover:text-amber-400" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400/20 flex items-center justify-center transition-colors">
                <Instagram size={16} className="text-slate-400 hover:text-amber-400" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-amber-400/20 flex items-center justify-center transition-colors">
                <Youtube size={16} className="text-slate-400 hover:text-amber-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/vehicles', label: 'Our Vehicles' },
                { href: '/services', label: 'Services' },
                { href: '/gallery', label: 'Project Gallery' },
                { href: '/estimator', label: 'Get a Quote' },
                { href: '/contact', label: 'Contact Us' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors group">
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-5">Services</h4>
            <ul className="space-y-3">
              {['Road Construction', 'Foundation Digging', 'Land Clearing', 'Material Transport', 'Site Leveling', 'Demolition'].map(s => (
                <li key={s} className="flex items-center gap-2 text-sm text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span>Cowl Bazzar to Pallavaram Main Road,<br />Pozhichalur, Chennai - 600074</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} className="text-amber-400 flex-shrink-0" />
                <a href="tel:+919841918265" className="hover:text-amber-400 transition-colors">+91 98419 18265</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail size={16} className="text-amber-400 flex-shrink-0" />
                <a href="mailto:info@vishwabalaji.com" className="hover:text-amber-400 transition-colors">info@vishwabalaji.com</a>
              </li>
            </ul>
            <a href="https://wa.me/919841918265" target="_blank" rel="noopener noreferrer"
              className="mt-5 w-full btn-shimmer px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
              📲 WhatsApp Us
            </a>
          </div>
        </div>

        <div className="section-divider w-full mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Vishwabalaji Earth Movers. All rights reserved.</p>
          <p>Built with ❤️ for professional earth moving services</p>
        </div>
      </div>
    </footer>
  );
}
