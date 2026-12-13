import { useState, useEffect } from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import Button from "@/components/ui/Button";
import { Menu, X, ArrowUpRight, ShieldCheck, Mail, MapPin } from "lucide-react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Our Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <StyleProvider buttonVariant="expand" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      
      {/* 1) STICKY BLURRED NAV */}
      <header data-section="navbar" className="fixed z-50 top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl">
        <div className="flex items-center justify-between px-5 py-3 rounded-full backdrop-blur-md bg-white/85 border border-[#121211]/10 shadow-lg shadow-black/5 transition-all duration-300">
          <a href="#hero" className="flex items-center gap-2.5 text-[#121211] font-extrabold text-lg tracking-tight group">
            <span className="flex items-center justify-center size-9 rounded-full bg-[#121211] text-white font-black text-sm group-hover:bg-[#1F5BFF] transition-colors duration-300">
              E
            </span>
            <span className="font-extrabold tracking-tight text-lg text-[#121211]">
              Evlo <span className="text-[#1F5BFF]">Digital</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-[#121211]/80 hover:text-[#1F5BFF] transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button text="Get a Free Mock-Up" href="#contact" variant="primary" animate={false} />
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center size-10 rounded-full bg-white border border-[#121211]/15 text-[#121211]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-5 rounded-3xl backdrop-blur-xl bg-white/95 border border-[#121211]/10 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 border-b border-[#121211]/5 text-base font-semibold text-[#121211] hover:text-[#1F5BFF]"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="size-4 text-[#1F5BFF]" />
              </a>
            ))}
            <div className="pt-2">
              <Button text="Get a Free Mock-Up" href="#contact" variant="primary" animate={false} className="w-full justify-center" />
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-0 min-h-screen bg-white">
        <Outlet />
      </main>

      {/* 10) FOOTER */}
      <footer data-section="footer" className="bg-white text-[#121211] py-16 border-t border-[#121211]/10">
        <div className="w-[var(--container)] mx-auto px-4 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#121211]/10">
            
            {/* Brand Column */}
            <div className="md:col-span-2 space-y-4">
              <a href="#hero" className="flex items-center gap-2.5 text-[#121211] font-extrabold text-xl">
                <span className="flex items-center justify-center size-9 rounded-full bg-[#121211] text-white font-black text-sm">
                  E
                </span>
                <span className="font-extrabold tracking-tight">
                  Evlo <span className="text-[#1F5BFF]">Digital</span>
                </span>
              </a>
              <p className="text-sm text-[#121211]/70 max-w-md leading-relaxed">
                Helping Melbourne local businesses evolve online with high-converting websites and Google Business Profile management.
              </p>
              <div className="flex flex-col gap-2 pt-2 text-xs text-[#121211]/70">
                <span className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-[#1F5BFF] shrink-0" />
                  Melbourne, Victoria, Australia
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="size-3.5 text-[#1F5BFF] shrink-0" />
                  <a href="mailto:admin@evlodigital.com" className="hover:text-[#1F5BFF] transition-colors">admin@evlodigital.com</a>
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-[#1F5BFF] shrink-0" />
                  ABN 74 576 360 949
                </span>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#121211]/50 mb-4">Navigation</h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a href="#hero" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Home</a></li>
                <li><a href="#services" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Services</a></li>
                <li><a href="#work" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Our Work</a></li>
                <li><a href="#about" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">About</a></li>
                <li><a href="#contact" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#121211]/50 mb-4">Legal</h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><Link to="/privacy" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-[#121211]/80 hover:text-[#1F5BFF] transition-colors">Terms of Service</Link></li>
              </ul>
              <div className="mt-6 pt-4 border-t border-[#121211]/10">
                <p className="text-xs text-[#121211]/50 leading-relaxed italic">
                  “Word of mouth has a ceiling. Marketing doesn’t.”
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#121211]/60">
            <p>© Evlo Digital, ABN 74 576 360 949, Melbourne, Victoria, Australia.</p>
            <p>Built for Melbourne local businesses.</p>
          </div>
        </div>
      </footer>
    </StyleProvider>
  );
}
