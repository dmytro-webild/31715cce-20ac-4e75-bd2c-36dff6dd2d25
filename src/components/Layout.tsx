import { useState, useEffect } from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import Button from "@/components/ui/Button";
import { Menu, X, ArrowUpRight, ShieldCheck, Mail, MapPin } from "lucide-react";
import { cls } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Our Work", href: "/our-work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <StyleProvider buttonVariant="expand" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      
      {/* Header / Navigation */}
      <header data-section="navbar" className="fixed z-50 top-4 left-1/2 -translate-x-1/2 w-content-width">
        <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-3.5 rounded-2xl backdrop-blur-md bg-background/90 border border-foreground/10 shadow-lg transition-all duration-300">
          <Link to="/" className="flex items-center gap-2.5 text-foreground font-bold text-xl tracking-tight">
            <span className="flex items-center justify-center size-9 rounded-xl bg-primary-cta text-primary-cta-text font-black text-lg shadow-sm">
              E
            </span>
            <span className="font-extrabold tracking-tight text-xl">Evlo <span className="text-foreground/70 font-normal">Digital</span></span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cls(
                    "text-sm font-medium transition-colors duration-200 hover:text-foreground",
                    isActive ? "text-foreground font-semibold" : "text-foreground/70"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button text="Get a Free Mock-Up" href="/contact" variant="primary" animate={false} />
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center size-10 rounded-xl bg-card border border-foreground/10 text-foreground"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-5 rounded-2xl backdrop-blur-xl bg-background/95 border border-foreground/10 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center justify-between py-2.5 border-b border-foreground/5 text-lg font-medium text-foreground hover:text-foreground/70"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="size-4 text-foreground/40" />
              </Link>
            ))}
            <div className="pt-2">
              <Button text="Get a Free Mock-Up" href="/contact" variant="primary" animate={false} className="w-full justify-center" />
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-24 min-h-screen">
        <Outlet />
      </main>

      {/* Footer */}
      <footer data-section="footer" className="mt-20 border-t border-foreground/10 bg-card/60 py-16">
        <div className="w-content-width mx-auto px-4 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-foreground/10">
            
            {/* Brand Column */}
            <div className="md:col-span-2 space-y-4">
              <Link to="/" className="flex items-center gap-2.5 text-foreground font-bold text-xl">
                <span className="flex items-center justify-center size-8 rounded-lg bg-primary-cta text-primary-cta-text font-black text-base">
                  E
                </span>
                <span className="font-extrabold tracking-tight">Evlo Digital</span>
              </Link>
              <p className="text-sm text-foreground/70 max-w-md leading-relaxed">
                Helping Melbourne local businesses evolve beyond word of mouth by building high-converting websites and managing Google Business Profiles.
              </p>
              <div className="flex flex-col gap-2 pt-2 text-xs text-foreground/70">
                <span className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-foreground/50 shrink-0" />
                  Service area: Melbourne, Victoria, Australia
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="size-3.5 text-foreground/50 shrink-0" />
                  <a href="mailto:admin@evlodigital.com" className="hover:underline">admin@evlodigital.com</a>
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-foreground/50 shrink-0" />
                  ABN: 74 576 360 949
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Pages</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/" className="text-foreground/70 hover:text-foreground transition-colors">Home</Link></li>
                <li><Link to="/services" className="text-foreground/70 hover:text-foreground transition-colors">Services</Link></li>
                <li><Link to="/our-work" className="text-foreground/70 hover:text-foreground transition-colors">Our Work</Link></li>
                <li><Link to="/about" className="text-foreground/70 hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-foreground/70 hover:text-foreground transition-colors">Contact & Mock-Up</Link></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Legal & Information</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/privacy" className="text-foreground/70 hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-foreground/70 hover:text-foreground transition-colors">Terms of Service</Link></li>
              </ul>
              <div className="mt-6 pt-4 border-t border-foreground/10">
                <p className="text-xs text-foreground/60 leading-normal">
                  “Word of mouth has a ceiling. Marketing doesn’t.”
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground/60">
            <p>© {new Date().getFullYear()} Evlo Digital (ABN 74 576 360 949). All rights reserved.</p>
            <p>Designed & built in Melbourne, Victoria, Australia.</p>
          </div>
        </div>
      </footer>
    </StyleProvider>
  );
}
