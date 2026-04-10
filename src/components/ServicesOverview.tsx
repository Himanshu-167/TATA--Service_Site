import { Link } from "react-router-dom";
import { Wrench, CircleStop, Zap, Car, Paintbrush, Snowflake, ArrowRight } from "lucide-react";

const services = [
  { icon: Wrench, title: "Engine Repair", desc: "Complete engine diagnostics & overhaul", color: "bg-blue-500/10 text-blue-500" },
  { icon: CircleStop, title: "Brake System", desc: "Pads, discs, fluid & caliper service", color: "bg-red-500/10 text-red-500" },
  { icon: Zap, title: "Electrical", desc: "Battery, alternator & wiring repair", color: "bg-yellow-500/10 text-yellow-500" },
  { icon: Car, title: "Suspension", desc: "Shocks, alignment & wheel balancing", color: "bg-green-500/10 text-green-500" },
  { icon: Paintbrush, title: "Body Work", desc: "Paint, dent removal & detailing", color: "bg-purple-500/10 text-purple-500" },
  { icon: Snowflake, title: "AC Service", desc: "Cooling system service & gas refill", color: "bg-cyan-500/10 text-cyan-500" },
];

const ServicesOverview = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Services</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">Comprehensive car care solutions with genuine parts and expert technicians</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {services.map((s) => (
          <div key={s.title} className="bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 group border border-border/50">
            <div className={`w-12 h-12 rounded-lg ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <s.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-card-foreground mb-1">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Link to="/services" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
          View All Parts & Services <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesOverview;
