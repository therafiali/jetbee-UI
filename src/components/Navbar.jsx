import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Services", path: "/services" },
  { label: "How It Works", path: "/how-it-works" },
  { label: "Pricing", path: "/pricing" },
  { label: "Track Parcel", path: "/tracking" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white border-b-2 border-black sticky top-0 z-50 font-['Raleway',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Jetbee" className="w-32 sm:w-40" />
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all hover:bg-black hover:text-white ${location.pathname === l.path ? "bg-black text-white" : "text-black"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/quote"
            className="bg-red-600 text-white px-6 py-2.5 text-sm font-black uppercase tracking-wider hover:bg-black transition-all"
          >
            Get Free Quote →
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block w-6 h-0.5 bg-black transition-all ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-black transition-all ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-black transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t-2 border-black bg-white">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`block px-6 py-4 text-sm font-black uppercase tracking-widest border-b border-gray-100 hover:bg-black hover:text-white transition-all ${location.pathname === l.path ? "bg-black text-white" : ""}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/quote"
            onClick={() => setOpen(false)}
            className="block px-6 py-4 bg-red-600 text-white text-sm font-black uppercase tracking-widest text-center"
          >
            Get Free Quote →
          </Link>
        </div>
      )}

    </nav>
  );
}
