'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/vehicles', label: 'Vehicles' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/estimator', label: 'Quote' },
  { href: '/contact', label: 'Contact' },
];

const portalLinks = [
  { href: '/client', label: 'Client Portal' },
  { href: '/admin', label: 'Admin Dashboard' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass shadow-lg shadow-black/30">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Vishwabalaji Earth Movers" width={44} height={44} className="rounded-full" />
          <div className="hidden sm:block">
            <div className="font-rajdhani font-black text-xl leading-tight text-white drop-shadow-md">VISHWABALAJI</div>
            <div className="text-[10px] text-amber-400 font-bold tracking-widest uppercase">Earth Movers</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === link.href
                  ? 'text-amber-400 bg-amber-400/10'
                  : 'text-slate-300 hover:text-amber-400 hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {/* Portal Dropdown */}
          <div className="relative ml-2">
            <button
              onClick={() => setPortalOpen(!portalOpen)}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-all"
            >
              Portal <ChevronDown size={14} className={`transition-transform ${portalOpen ? 'rotate-180' : ''}`} />
            </button>
            {portalOpen && (
              <div className="absolute top-full right-0 mt-2 w-44 glass rounded-xl overflow-hidden shadow-2xl">
                {portalLinks.map(link => (
                  <Link key={link.href} href={link.href} onClick={() => setPortalOpen(false)}
                    className="flex items-center px-4 py-3 text-sm text-slate-300 hover:text-amber-400 hover:bg-amber-400/10 transition-all">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919841918265" className="flex items-center gap-2 text-sm text-slate-300 hover:text-amber-400 transition-colors">
            <Phone size={14} /> <span>+91 98419 18265</span>
          </a>
          <a href="https://wa.me/919841918265" target="_blank" rel="noopener noreferrer"
            className="btn-shimmer px-4 py-2 rounded-lg text-sm flex items-center gap-2">
            📲 Book Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-slate-300 hover:text-amber-400">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden glass border-t border-amber-400/10">
          <nav className="px-4 py-4 flex flex-col gap-1">
            {[...navLinks, ...portalLinks].map(link => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.href ? 'text-amber-400 bg-amber-400/10' : 'text-slate-300 hover:text-amber-400 hover:bg-white/5'
                }`}>
                {link.label}
              </Link>
            ))}
            <a href="tel:+919841918265" className="mt-2 flex items-center gap-2 px-4 py-3 text-sm text-slate-300">
              <Phone size={14} /> +91 98419 18265
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
