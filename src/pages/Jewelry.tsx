import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getJewelry } from "@/lib/store";
import { JewelryCard } from "@/components/ui/JewelryCard";
import { cn } from "@/lib/utils";
import { useStorage } from "@/hooks/useStorage";
import { Search } from "lucide-react";

const CATEGORIES = ["All", "Rings", "Bracelets", "Earrings", "Necklaces"] as const;

const inputCls = "bg-[#0a0900] border border-white/10 text-white placeholder:text-white/30 px-4 py-2.5 text-sm focus:outline-none focus:border-[#c9a84c]/50 transition-colors rounded";

export default function Jewelry() {
  const items = useStorage(getJewelry);
  const [category, setCategory] = useState<string>("All");
  const [type, setType] = useState<"all" | "natural" | "lab-grown">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  let filteredItems = items.filter(item => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesType = type === "all" || item.diamondType === type;
    const matchesSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.description?.toLowerCase().includes(search.toLowerCase());
    
    let matchesPrice = true;
    if (minPrice) matchesPrice = matchesPrice && (item.price || 0) >= parseFloat(minPrice);
    if (maxPrice) matchesPrice = matchesPrice && (item.price || 0) <= parseFloat(maxPrice);
    
    return matchesCategory && matchesType && matchesSearch && matchesPrice;
  });

  // Sort
  filteredItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'price-high') return (b.price || 0) - (a.price || 0);
    if (sortBy === 'price-low') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const hasFilters = search || minPrice || maxPrice;

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary uppercase tracking-[0.2em] text-sm block mb-4">Timeless Elegance</span>
          <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-6">Fine Jewelry</h1>
          <p className="text-muted-foreground leading-relaxed">
            Exquisite designs meticulously crafted by master artisans. 
            Each piece is a testament to our dedication to luxury and perfection.
          </p>
        </motion.div>

        {/* Category & Type Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 pb-6 border-b border-border/30"
        >
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "px-4 py-2 text-xs uppercase tracking-widest transition-all rounded",
                  category === c 
                    ? "bg-primary text-primary-foreground" 
                    : "border border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex bg-card/50 p-1 border border-border/30 rounded gap-1">
            {(["all", "natural", "lab-grown"] as const).map(t => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  "px-3 py-1.5 text-xs uppercase tracking-widest transition-all rounded",
                  type === t 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Search & Price Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-10 pb-8 border-b border-border/30"
        >
          {/* Search Bar */}
          <div className="mb-4 relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="text"
              placeholder="Search jewelry..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`${inputCls} pl-11 w-full`}
            />
          </div>

          {/* Price Range & Sort */}
          <div className="flex flex-wrap gap-3 items-center justify-center">
            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              className={`${inputCls} w-32`}
            />
            <span className="text-muted-foreground">–</span>
            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              className={`${inputCls} w-32`}
            />
            
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={`${inputCls} flex-1 min-w-32`}>
              <option value="name">Sort: Name</option>
              <option value="price-high">Sort: Price (High to Low)</option>
              <option value="price-low">Sort: Price (Low to High)</option>
            </select>

            {hasFilters && (
              <button
                onClick={() => { setSearch(""); setMinPrice(""); setMaxPrice(""); }}
                className="px-3 py-2.5 text-primary/60 hover:text-primary text-xs uppercase tracking-widest transition-colors border border-primary/20 hover:border-primary/40 rounded"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-center mt-4">
            <span className="text-muted-foreground text-xs uppercase tracking-widest">
              {filteredItems.length} piece{filteredItems.length !== 1 ? 's' : ''} found
            </span>
          </div>
        </motion.div>

        {/* Jewelry Grid */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 border border-border/30 rounded"
          >
            <p className="text-muted-foreground mb-4">No jewelry pieces match your search criteria.</p>
            <button
              onClick={() => { setSearch(""); setMinPrice(""); setMaxPrice(""); }}
              className="text-primary hover:text-primary/80 text-sm uppercase tracking-widest transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredItems.map((item, idx) => (
                <JewelryCard key={item.id} jewelry={item} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
