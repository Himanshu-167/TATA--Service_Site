import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, User, Wrench, Menu, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

const Navbar = () => {
  const { itemCount } = useCart();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
            <Wrench className="w-5 h-5 text-accent-foreground" />
          </div>
          <span className="text-lg font-bold text-primary-foreground tracking-tight">AutoCare Pro</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === "/" ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"}`}>
            Home
          </Link>
          <Link to="/services" className={`text-sm font-medium transition-colors ${location.pathname === "/services" ? "text-accent" : "text-primary-foreground/70 hover:text-primary-foreground"}`}>
            Parts & Services
          </Link>
          <Link to="/cart" className="relative text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to="/login" className="flex items-center gap-2 bg-accent hover:bg-red-brand-light text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:shadow-lg">
            <User className="w-4 h-4" />
            Login
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-primary-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10 p-4 space-y-3 animate-fade-in">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block text-primary-foreground/80 hover:text-primary-foreground py-2">Home</Link>
          <Link to="/services" onClick={() => setMobileOpen(false)} className="block text-primary-foreground/80 hover:text-primary-foreground py-2">Parts & Services</Link>
          <Link to="/cart" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground py-2">
            Cart {itemCount > 0 && <span className="bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">{itemCount}</span>}
          </Link>
          <Link to="/login" onClick={() => setMobileOpen(false)} className="block bg-accent text-accent-foreground text-center py-2 rounded-lg font-semibold">Login</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
