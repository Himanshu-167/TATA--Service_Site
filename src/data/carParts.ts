export interface CarPart {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  icon: string;
}

export const categories = [
  "Engine", "Brakes", "Suspension", "Electrical", "Transmission", "Body & Exterior", "Interior", "Services"
];

export const carParts: CarPart[] = [
  // Engine
  { id: "e1", name: "Engine Oil Change", category: "Engine", price: 1500, description: "Full synthetic engine oil replacement", icon: "Droplets" },
  { id: "e2", name: "Oil Filter", category: "Engine", price: 450, description: "Premium oil filter replacement", icon: "Filter" },
  { id: "e3", name: "Air Filter", category: "Engine", price: 600, description: "High-flow air filter", icon: "Wind" },
  { id: "e4", name: "Spark Plugs (Set of 4)", category: "Engine", price: 1200, description: "Iridium spark plugs set", icon: "Zap" },
  { id: "e5", name: "Timing Belt", category: "Engine", price: 3500, description: "Timing belt replacement with tensioner", icon: "RotateCw" },
  { id: "e6", name: "Radiator Coolant Flush", category: "Engine", price: 800, description: "Complete coolant system flush", icon: "Thermometer" },

  // Brakes
  { id: "b1", name: "Front Brake Pads", category: "Brakes", price: 2200, description: "Ceramic front brake pads", icon: "CircleStop" },
  { id: "b2", name: "Rear Brake Pads", category: "Brakes", price: 1800, description: "Ceramic rear brake pads", icon: "CircleStop" },
  { id: "b3", name: "Brake Disc (Front)", category: "Brakes", price: 3500, description: "Ventilated front disc rotor", icon: "Disc" },
  { id: "b4", name: "Brake Fluid Change", category: "Brakes", price: 500, description: "DOT 4 brake fluid replacement", icon: "Droplets" },
  { id: "b5", name: "Brake Caliper Repair", category: "Brakes", price: 2800, description: "Caliper rebuild and servicing", icon: "Wrench" },

  // Suspension
  { id: "s1", name: "Front Shock Absorber", category: "Suspension", price: 4500, description: "Gas-charged front shock absorber", icon: "ArrowUpDown" },
  { id: "s2", name: "Rear Shock Absorber", category: "Suspension", price: 3800, description: "Gas-charged rear shock absorber", icon: "ArrowUpDown" },
  { id: "s3", name: "Wheel Alignment", category: "Suspension", price: 1200, description: "4-wheel computerized alignment", icon: "Target" },
  { id: "s4", name: "Wheel Balancing", category: "Suspension", price: 600, description: "Dynamic wheel balancing", icon: "Circle" },

  // Electrical
  { id: "el1", name: "Car Battery", category: "Electrical", price: 5500, description: "65Ah maintenance-free battery", icon: "Battery" },
  { id: "el2", name: "Alternator", category: "Electrical", price: 6500, description: "OEM spec alternator replacement", icon: "Zap" },
  { id: "el3", name: "Starter Motor", category: "Electrical", price: 5000, description: "Starter motor replacement", icon: "Power" },
  { id: "el4", name: "Headlight Bulb (Pair)", category: "Electrical", price: 1200, description: "LED headlight bulbs", icon: "Lightbulb" },

  // Transmission
  { id: "t1", name: "Clutch Plate", category: "Transmission", price: 4500, description: "OEM clutch plate replacement", icon: "Settings" },
  { id: "t2", name: "Gear Oil Change", category: "Transmission", price: 1000, description: "Transmission fluid replacement", icon: "Droplets" },
  { id: "t3", name: "Clutch Cable", category: "Transmission", price: 800, description: "Clutch cable adjustment/replacement", icon: "Cable" },

  // Body & Exterior
  { id: "bx1", name: "Full Body Paint", category: "Body & Exterior", price: 25000, description: "Complete exterior paint job", icon: "Paintbrush" },
  { id: "bx2", name: "Dent Removal", category: "Body & Exterior", price: 2000, description: "Paintless dent repair", icon: "Hammer" },
  { id: "bx3", name: "Windshield Replacement", category: "Body & Exterior", price: 8000, description: "Laminated safety windshield", icon: "Square" },

  // Interior
  { id: "i1", name: "AC Service & Gas Refill", category: "Interior", price: 2500, description: "Complete AC system service", icon: "Snowflake" },
  { id: "i2", name: "Interior Deep Clean", category: "Interior", price: 3000, description: "Full interior detailing", icon: "Sparkles" },
  { id: "i3", name: "Seat Cover Set", category: "Interior", price: 4000, description: "Premium leather seat covers", icon: "Armchair" },

  // Services
  { id: "sv1", name: "General Inspection", category: "Services", price: 500, description: "50-point vehicle inspection", icon: "ClipboardCheck" },
  { id: "sv2", name: "Full Car Wash", category: "Services", price: 800, description: "Exterior wash + interior vacuum", icon: "Car" },
  { id: "sv3", name: "Engine Diagnostics (OBD)", category: "Services", price: 1000, description: "Computer diagnostic scan", icon: "MonitorCheck" },
  { id: "sv4", name: "Tyre Replacement (Each)", category: "Services", price: 3500, description: "Premium all-season tyre", icon: "Circle" },
];

export const employees = [
  { id: "emp1", name: "Rajesh Kumar", role: "Senior Mechanic", avatar: "RK" },
  { id: "emp2", name: "Amit Sharma", role: "Engine Specialist", avatar: "AS" },
  { id: "emp3", name: "Vikram Singh", role: "Body Work Expert", avatar: "VS" },
  { id: "emp4", name: "Suresh Patel", role: "Electrician", avatar: "SP" },
  { id: "emp5", name: "Deepak Verma", role: "Suspension Specialist", avatar: "DV" },
  { id: "emp6", name: "Arun Gupta", role: "Service Advisor", avatar: "AG" },
];
