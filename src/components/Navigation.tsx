import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import butterflyLogo from "@/assets/butterfly-logo.png";
const Navigation = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isActive = (path: string) => location.pathname === path;
  const navLinks = [{
    path: "/",
    label: "Home"
  }, {
    path: "/about",
    label: "About Us"
  }, {
    path: "/services#services",
    label: "Our Services"
  }];
  return <nav className="fixed top-0 left-0 w-full z-[999] border-b border-white/[0.08] shadow-sm" style={{
    background: "rgba(3, 3, 3, 0.85)",
    backdropFilter: "blur(10px)"
  }}>
      <div className="h-12 px-[6%] flex items-center justify-between py-0 my-0">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer group">
          
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-black text-white tracking-tight leading-none">
              PICO
            </span>
            <span className="text-[20px] font-light text-white/80 leading-none">
              STUDIO
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map(link => <Link key={link.path} to={link.path} className={`text-[18px] font-medium transition-all duration-200 relative pb-1 ${isActive(link.path) ? "text-white" : "text-white/70 hover:text-accent-blue"}`}>
              {link.label}
              {isActive(link.path) && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent-blue" />}
            </Link>)}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white p-2">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && <div className="md:hidden bg-[#030303] border-t border-white/[0.08] py-4">
          {navLinks.map(link => <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)} className={`block px-[6%] py-3 text-[18px] font-medium ${isActive(link.path) ? "text-accent-blue" : "text-white/70 hover:text-accent-blue"}`}>
              {link.label}
            </Link>)}
        </div>}
    </nav>;
};
export default Navigation;