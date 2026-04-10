import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, Star } from "lucide-react";
import heroImage from "@/assests/hero-workshop.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Professional car workshop" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>

      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-block bg-accent/20 text-accent border border-accent/30 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            Trusted by 10,000+ Vehicle Owners
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-gradient-hero leading-tight mb-6">
            Premium Car Repair & Service Center
          </h1>
          <p className="text-lg text-primary-foreground/70 mb-8 leading-relaxed max-w-lg">
            Expert diagnostics, genuine parts, and certified mechanics. Your vehicle deserves the best care — from routine maintenance to major repairs.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="/services" className="inline-flex items-center gap-2 bg-accent hover:bg-red-brand-light text-accent-foreground px-8 py-3.5 rounded-lg text-base font-bold transition-all hover:shadow-xl hover:shadow-accent/20">
              Explore Services <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-3.5 rounded-lg text-base font-bold transition-all">
              Employee Login
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md">
            {[
              { icon: Shield, label: "Warranty", value: "6 Months" },
              { icon: Clock, label: "Quick Service", value: "Same Day" },
              { icon: Star, label: "Rating", value: "4.9/5" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 text-accent mx-auto mb-1" />
                <p className="text-xl font-bold text-primary-foreground">{stat.value}</p>
                <p className="text-xs text-primary-foreground/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
