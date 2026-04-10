import { useCart } from "@/contexts/CartContext";
import { employees } from "@/data/carParts";
import { Trash2, Plus, Minus, FileText, Download, Users, Car as CarIcon } from "lucide-react";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Cart = () => {
  const {
    items, removeItem, updateQuantity, total, clearCart,
    assignedEmployees, setAssignedEmployees,
    customerName, setCustomerName, vehicleInfo, setVehicleInfo,
  } = useCart();
  const [showBill, setShowBill] = useState(false);
  const billRef = useRef<HTMLDivElement>(null);

  const toggleEmployee = (emp: typeof employees[0]) => {
    const exists = assignedEmployees.find((e) => e.id === emp.id);
    if (exists) setAssignedEmployees(assignedEmployees.filter((e) => e.id !== emp.id));
    else setAssignedEmployees([...assignedEmployees, emp]);
  };

  const gst = total * 0.18;
  const grandTotal = total + gst;

  const handleGenerateBill = () => {
    if (!customerName.trim()) { toast.error("Please enter customer name"); return; }
    if (!vehicleInfo.trim()) { toast.error("Please enter vehicle info"); return; }
    if (items.length === 0) { toast.error("Cart is empty"); return; }
    setShowBill(true);
  };

  const handleDownload = () => {
    if (!billRef.current) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>Invoice - AutoCare Pro</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; color: #1a1a2e; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #1a1a2e; color: white; }
        .total-row { font-weight: bold; font-size: 1.1em; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; border-bottom: 3px solid #e63946; padding-bottom: 20px; }
        .logo { font-size: 24px; font-weight: bold; color: #1a1a2e; }
        .accent { color: #e63946; }
        @media print { body { padding: 20px; } }
      </style></head><body>
      ${billRef.current.innerHTML}
      <script>window.print(); window.close();</script>
      </body></html>
    `);
    printWindow.document.close();
  };

  if (items.length === 0 && !showBill) {
    return (
      <div className="min-h-screen bg-background pt-24 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add parts and services from our catalog</p>
          <Link to="/services" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Browse Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          {showBill ? "Invoice" : "Service Cart"}
        </h1>

        {!showBill ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="bg-card rounded-xl p-4 border border-border/50 shadow-card flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                    <p className="font-bold text-foreground mt-1">₹{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-secondary rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-muted rounded-l-lg transition"><Minus className="w-4 h-4 text-foreground" /></button>
                      <span className="text-sm font-bold text-foreground w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-muted rounded-r-lg transition"><Plus className="w-4 h-4 text-foreground" /></button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Customer info */}
              <div className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
                <h3 className="font-bold text-card-foreground mb-4 flex items-center gap-2"><CarIcon className="w-5 h-5 text-accent" /> Vehicle Details</h3>
                <div className="space-y-3">
                  <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer Name" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm" />
                  <input value={vehicleInfo} onChange={(e) => setVehicleInfo(e.target.value)} placeholder="Vehicle (e.g. Tata Nexon 2024)" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm" />
                </div>
              </div>

              {/* Assign employees */}
              <div className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
                <h3 className="font-bold text-card-foreground mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-accent" /> Assign Mechanics</h3>
                <div className="space-y-2">
                  {employees.map((emp) => {
                    const isSelected = assignedEmployees.some((e) => e.id === emp.id);
                    return (
                      <button key={emp.id} onClick={() => toggleEmployee(emp)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                          isSelected ? "bg-accent/10 border border-accent/30" : "bg-secondary/50 border border-transparent hover:bg-secondary"
                        }`}>
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${isSelected ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                          {emp.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-card-foreground">{emp.name}</p>
                          <p className="text-xs text-muted-foreground">{emp.role}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-card rounded-xl p-5 border border-border/50 shadow-card">
                <h3 className="font-bold text-card-foreground mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold text-lg text-foreground">
                    <span>Total</span><span>₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={handleGenerateBill} className="w-full mt-4 bg-accent text-accent-foreground py-3 rounded-lg font-bold hover:bg-red-brand-light transition-all flex items-center justify-center gap-2">
                  <FileText className="w-5 h-5" /> Generate Bill
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Bill View */
          <div className="max-w-3xl mx-auto">
            <div ref={billRef} className="bg-card rounded-xl p-8 border border-border shadow-elevated">
              <div className="flex justify-between items-start mb-8 pb-6 border-b-2 border-accent">
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">AutoCare Pro</h2>
                  <p className="text-sm text-muted-foreground">Premium Car Service Center</p>
                  <p className="text-sm text-muted-foreground">Sector 15, Gurugram, HR</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Invoice #{Math.floor(Math.random() * 90000 + 10000)}</p>
                  <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <p className="text-muted-foreground">Customer</p>
                  <p className="font-semibold text-card-foreground">{customerName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Vehicle</p>
                  <p className="font-semibold text-card-foreground">{vehicleInfo}</p>
                </div>
              </div>

              <table className="w-full text-sm mb-6">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="text-left p-3 rounded-tl-lg">Item</th>
                    <th className="text-center p-3">Qty</th>
                    <th className="text-right p-3">Price</th>
                    <th className="text-right p-3 rounded-tr-lg">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-border">
                      <td className="p-3 text-card-foreground">{item.name}</td>
                      <td className="p-3 text-center text-muted-foreground">{item.quantity}</td>
                      <td className="p-3 text-right text-muted-foreground">₹{item.price.toLocaleString()}</td>
                      <td className="p-3 text-right font-medium text-card-foreground">₹{(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end mb-6">
                <div className="w-64 space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold text-lg text-card-foreground">
                    <span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {assignedEmployees.length > 0 && (
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-card-foreground mb-2">Assigned Technicians:</p>
                  <div className="flex flex-wrap gap-2">
                    {assignedEmployees.map((emp) => (
                      <span key={emp.id} className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full">
                        {emp.name} — {emp.role}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4 mt-6 justify-center">
              <button onClick={handleDownload} className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-red-brand-light transition">
                <Download className="w-5 h-5" /> Download / Print
              </button>
              <button onClick={() => { clearCart(); setShowBill(false); }} className="px-6 py-3 rounded-lg font-semibold border border-border text-foreground hover:bg-secondary transition">
                New Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
