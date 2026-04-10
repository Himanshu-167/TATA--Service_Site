import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wrench, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { employees } from "@/data/carParts";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      toast.success("Logged in successfully!");
      navigate("/dashboard");
    } else {
      toast.error("Please enter credentials");
    }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4">
      <div className="bg-card rounded-2xl p-8 w-full max-w-md shadow-elevated animate-fade-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-7 h-7 text-accent-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-card-foreground">Employee Login</h1>
          <p className="text-muted-foreground text-sm mt-1">Access the AutoCare Pro dashboard</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-card-foreground mb-1 block">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="employee@autocarepro.in" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50" />
          </div>
          <div>
            <label className="text-sm font-medium text-card-foreground mb-1 block">Password</label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button type="submit" className="w-full bg-accent text-accent-foreground py-3 rounded-lg font-bold hover:bg-red-brand-light transition-all">
            Sign In
          </button>
        </form>
        <p className="text-xs text-muted-foreground text-center mt-4">Demo: Use any email/password to login</p>
      </div>
    </div>
  );
};

export default Login;
