import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { carParts, categories } from "@/data/carParts";
import { ShoppingCart, Check, Search } from "lucide-react";
import { toast } from "sonner";
import carPartsImage from "@/assests/car-parts.jpg";

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { addItem, items } = useCart();

  const filtered = carParts.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const isInCart = (id: string) => items.some((i) => i.id === id);

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img src={carPartsImage} alt="Car parts" width={1280} height={720} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/85 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">Parts & Services</h1>
            <p className="text-primary-foreground/60">Select components and services for your vehicle</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search parts or services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground border border-border hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Parts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((part) => (
            <div key={part.id} className="bg-card rounded-xl p-5 border border-border/50 shadow-card hover:shadow-elevated transition-all group">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">{part.category}</span>
              </div>
              <h3 className="font-bold text-card-foreground mb-1">{part.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{part.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-foreground">₹{part.price.toLocaleString()}</span>
                <button
                  onClick={() => {
                    addItem({ id: part.id, name: part.name, category: part.category, price: part.price });
                    toast.success(`${part.name} added to cart`);
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isInCart(part.id)
                      ? "bg-green-500/10 text-green-600 border border-green-500/30"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {isInCart(part.id) ? <><Check className="w-4 h-4" /> Added</> : <><ShoppingCart className="w-4 h-4" /> Add</>}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No parts found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
