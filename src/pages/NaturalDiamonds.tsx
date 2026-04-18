import { useState } from "react";
import { motion } from "framer-motion";
import { getDiamonds } from "@/lib/store";
import { DiamondCard } from "@/components/ui/DiamondCard";
import { useStorage } from "@/hooks/useStorage";
import { Search } from "lucide-react";

const SHAPES = ['All', 'Round', 'Oval', 'Princess', 'Emerald', 'Cushion', 'Pear', 'Marquise', 'Radiant', 'Asscher', 'Heart'];
const COLORS = ['All', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const CLARITIES = ['All', 'FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];
const CERTS = ['All', 'GIA', 'IGI'];
const STATUSES = ['All', 'Available', 'Sold', 'Hold'];

const selectCls = "bg-[#0a0900] border border-white/10 text-white/70 px-3 py-2.5 text-xs uppercase tracking-wider focus:outline-none focus:border-[#c9a84c]/50 transition-colors cursor-pointer rounded";
const inputCls = "bg-[#0a0900] border border-white/10 text-white placeholder:text-white/30 px-4 py-2.5 text-sm focus:outline-none focus:border-[#c9a84c]/50 transition-colors rounded";

export default function NaturalDiamonds() {
  const all = useStorage(() => getDiamonds().filter(d => d.type === 'natural'));
  const [shape, setShape] = useState('All');
  const [color, setColor] = useState('All');
  const [clarity, setClarity] = useState('All');
  const [cert, setCert] = useState('All');
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');

  let filtered = all.filter(d => {
    if (shape !== 'All' && d.shape !== shape) return false;
    if (color !== 'All' && d.color !== color) return false;
    if (clarity !== 'All' && d.clarity !== clarity) return false;
    if (cert !== 'All' && d.certification !== cert) return false;
    if (status !== 'All' && d.status !== status) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.certificateNumber.includes(search)) return false;
    return true;
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'carat-high') return b.carat - a.carat;
    if (sortBy === 'carat-low') return a.carat - b.carat;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const hasFilters = shape !== 'All' || color !== 'All' || clarity !== 'All' || cert !== 'All' || status !== 'All' || search;

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary uppercase tracking-[0.2em] text-sm block mb-4">The Earth's Masterpiece</span>
          <h1 className="font-serif text-4xl md:text-6xl text-foreground mb-6">Natural Diamonds</h1>
          <p className="text-muted-foreground leading-relaxed">
            Discover our curated collection of responsibly sourced natural diamonds.
            Each stone is selected for exceptional brilliance and graded by the world's foremost gemological laboratories.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 pb-10 border-b border-border/30"
        >
          {/* Search Bar */}
          <div className="mb-6 relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="text"
              placeholder="Search by name or certificate..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`${inputCls} pl-11 w-full`}
              data-testid="diamond-search"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap gap-2 items-center justify-center mb-4">
            <select value={shape} onChange={e => setShape(e.target.value)} className={selectCls} data-testid="filter-shape">
              {SHAPES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Shapes' : s}</option>)}
            </select>
            <select value={color} onChange={e => setColor(e.target.value)} className={selectCls} data-testid="filter-color">
              {COLORS.map(c => <option key={c} value={c}>{c === 'All' ? 'All Colors' : `Color ${c}`}</option>)}
            </select>
            <select value={clarity} onChange={e => setClarity(e.target.value)} className={selectCls} data-testid="filter-clarity">
              {CLARITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Clarities' : c}</option>)}
            </select>
            <select value={cert} onChange={e => setCert(e.target.value)} className={selectCls} data-testid="filter-cert">
              {CERTS.map(c => <option key={c} value={c}>{c === 'All' ? 'All Certs' : c}</option>)}
            </select>
            <select value={status} onChange={e => setStatus(e.target.value)} className={selectCls} data-testid="filter-status">
              {STATUSES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={selectCls}>
              <option value="name">Sort: Name</option>
              <option value="carat-high">Sort: Carat (High to Low)</option>
              <option value="carat-low">Sort: Carat (Low to High)</option>
            </select>
            {hasFilters && (
              <button
                onClick={() => { setShape('All'); setColor('All'); setClarity('All'); setCert('All'); setStatus('All'); setSearch(''); }}
                className="px-3 py-2.5 text-primary/60 hover:text-primary text-xs uppercase tracking-widest transition-colors border border-primary/20 hover:border-primary/40 rounded"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="text-center mb-8">
            <span className="text-muted-foreground text-xs uppercase tracking-widest">
              {filtered.length} stone{filtered.length !== 1 ? 's' : ''} found
            </span>
          </div>
        </motion.div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 border border-border/30 rounded"
          >
            <p className="text-muted-foreground mb-4">No diamonds match your current filters.</p>
            <button
              onClick={() => { setShape('All'); setColor('All'); setClarity('All'); setCert('All'); setStatus('All'); setSearch(''); }}
              className="text-primary hover:text-primary/80 text-sm uppercase tracking-widest transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((diamond, idx) => (
              <DiamondCard key={diamond.id} diamond={diamond} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
