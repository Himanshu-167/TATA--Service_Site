import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { employees } from "@/data/carParts";
import { LogOut, Users, Wrench, Car, ClipboardList, TrendingUp } from "lucide-react";
import { toast } from "sonner";

const recentJobs = [
  { id: 1, customer: "Rahul Mehta", vehicle: "Tata Nexon 2023", status: "In Progress", services: "Engine Oil + Air Filter", mechanic: "Rajesh Kumar" },
  { id: 2, customer: "Priya Sharma", vehicle: "Hyundai Creta 2024", status: "Completed", services: "Full Brake Service", mechanic: "Amit Sharma" },
  { id: 3, customer: "Arjun Reddy", vehicle: "Maruti Brezza 2022", status: "Pending", services: "AC Service + Battery", mechanic: "Suresh Patel" },
  { id: 4, customer: "Neha Gupta", vehicle: "Kia Seltos 2024", status: "In Progress", services: "Suspension + Alignment", mechanic: "Deepak Verma" },
];

const stats = [
  { icon: Car, label: "Vehicles Today", value: "12", color: "bg-blue-500/10 text-blue-500" },
  { icon: Wrench, label: "Active Jobs", value: "8", color: "bg-accent/10 text-accent" },
  { icon: Users, label: "Mechanics On Duty", value: "6", color: "bg-green-500/10 text-green-500" },
  { icon: TrendingUp, label: "Revenue Today", value: "₹85,400", color: "bg-yellow-500/10 text-yellow-600" },
];

const statusColor: Record<string, string> = {
  "In Progress": "bg-blue-500/10 text-blue-600",
  "Completed": "bg-green-500/10 text-green-600",
  "Pending": "bg-yellow-500/10 text-yellow-600",
};

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) navigate("/login");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Admin</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition text-sm">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
              <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-card-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Employees */}
        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-card mb-8">
          <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" /> Team Members
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {employees.map((emp) => (
              <div key={emp.id} className="text-center p-4 bg-secondary/50 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-2 font-bold text-sm">
                  {emp.avatar}
                </div>
                <p className="text-sm font-semibold text-card-foreground">{emp.name}</p>
                <p className="text-xs text-muted-foreground">{emp.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-card">
          <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-accent" /> Recent Jobs
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-3 text-muted-foreground font-medium">Customer</th>
                  <th className="py-3 text-muted-foreground font-medium">Vehicle</th>
                  <th className="py-3 text-muted-foreground font-medium">Services</th>
                  <th className="py-3 text-muted-foreground font-medium">Mechanic</th>
                  <th className="py-3 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentJobs.map((job) => (
                  <tr key={job.id} className="border-b border-border/50">
                    <td className="py-3 text-card-foreground font-medium">{job.customer}</td>
                    <td className="py-3 text-muted-foreground">{job.vehicle}</td>
                    <td className="py-3 text-muted-foreground">{job.services}</td>
                    <td className="py-3 text-muted-foreground">{job.mechanic}</td>
                    <td className="py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[job.status]}`}>{job.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            <Wrench className="w-4 h-4" /> Create New Service Order
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
