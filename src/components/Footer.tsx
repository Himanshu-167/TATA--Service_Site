import { Wrench, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground/70 py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Wrench className="w-4 h-4 text-accent-foreground" />
            </div>
            <span className="font-bold text-primary-foreground">AutoCare Pro</span>
          </div>
          <p className="text-sm">Premium car repair and servicing center. Trusted by thousands of vehicle owners across India.</p>
        </div>
        <div>
          <h4 className="font-semibold text-primary-foreground mb-3">Contact</h4>
          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98765 43210</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> service@autocarepro.in</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Sector 15, Gurugram, HR</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-primary-foreground mb-3">Hours</h4>
          <div className="space-y-1 text-sm">
            <p>Mon - Sat: 8:00 AM - 7:00 PM</p>
            <p>Sunday: 9:00 AM - 2:00 PM</p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 pt-6 text-center text-sm">
        © 2026 AutoCare Pro. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
