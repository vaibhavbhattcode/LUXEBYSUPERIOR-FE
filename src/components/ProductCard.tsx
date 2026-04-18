import { motion } from "framer-motion";
import { Link } from "wouter";
import { Diamond, Jewelry } from "@/lib/store";
import { ShoppingCart, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Diamond | Jewelry;
  type: 'diamond' | 'jewelry';
  onAddToCart?: (product: any) => void;
}

export function ProductCard({ product, type, onAddToCart }: ProductCardProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
      toast({ title: 'Added to Cart', description: 'Product added successfully.' });
    }
  };

  if (type === 'diamond') {
    const diamond = product as Diamond;
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-[#111] border border-white/10 hover:border-[#c9a84c]/50 transition-all duration-300 overflow-hidden"
      >
        {/* Image Placeholder */}
        <div className="aspect-square bg-gradient-to-br from-[#1a1410] to-[#0a0800] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-32 h-32 opacity-30" viewBox="0 0 100 100" fill="none">
              <polygon points="50,10 90,40 70,100 30,100 10,40" stroke="#c9a84c" strokeWidth="1.5"/>
              <polygon points="50,10 90,40 50,50 10,40" fill="#c9a84c" fillOpacity="0.15"/>
            </svg>
          </div>
          {diamond.tag && (
            <div className="absolute top-2 right-2 px-2 py-1 bg-[#c9a84c] text-black text-xs uppercase tracking-widest font-semibold">
              {diamond.tag}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-white font-medium text-lg mb-2">{diamond.name || `${diamond.carat}ct ${diamond.shape}`}</h3>
          
          <div className="space-y-2 mb-4 text-xs">
            <div className="flex justify-between">
              <span className="text-white/50">Carat</span>
              <span className="text-[#c9a84c] font-medium">{diamond.carat}ct</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Color • Clarity • Cut</span>
              <span className="text-white/70">{diamond.color} • {diamond.clarity} • {diamond.cut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">{diamond.certification}</span>
              <span className="text-white/70">#{diamond.certificateNumber}</span>
            </div>
          </div>

          {diamond.price && (
            <div className="mb-4 pb-4 border-t border-white/10">
              <div className="text-[#c9a84c] text-lg font-semibold">{diamond.price}</div>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest font-medium hover:bg-[#e8c96b] transition-colors"
            >
              <ShoppingCart size={14} /> Add
            </button>
            <Link
              href={`/product/diamond/${diamond.id}`}
              className="flex-1 py-2 border border-white/20 text-white text-xs uppercase tracking-widest hover:border-white/50 transition-colors text-center"
            >
              Details
            </Link>
          </div>

          <div className={`mt-3 text-xs font-medium ${diamond.status === 'Available' ? 'text-green-400' : diamond.status === 'Sold' ? 'text-red-400' : 'text-yellow-400'}`}>
            {diamond.status}
          </div>
        </div>
      </motion.div>
    );
  }

  // Jewelry Card
  const jewelry = product as Jewelry;
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-[#111] border border-white/10 hover:border-[#c9a84c]/50 transition-all duration-300 overflow-hidden"
    >
      {/* Image Placeholder */}
      <div className="aspect-square bg-gradient-to-br from-[#1a1410] to-[#0a0800] flex items-center justify-center relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-32 h-32 opacity-30" viewBox="0 0 100 100" fill="none">
            <path d="M20 40 Q20 20 50 15 Q80 20 80 40 L75 80 Q75 85 70 85 L30 85 Q25 85 25 80 Z" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
            <circle cx="50" cy="35" r="8" fill="#c9a84c" opacity="0.2"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-white font-medium text-lg mb-2">{jewelry.name}</h3>
        
        <p className="text-white/60 text-xs mb-3 line-clamp-2">{jewelry.description}</p>

        <div className="space-y-2 mb-4 text-xs">
          <div className="flex justify-between">
            <span className="text-white/50">Category</span>
            <span className="text-white/70 capitalize">{jewelry.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">Gold</span>
            <span className="text-white/70">{jewelry.goldType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">Diamond Type</span>
            <span className="text-[#c9a84c] capitalize">{jewelry.diamondType}</span>
          </div>
        </div>

        <div className="flex gap-2 mb-3">
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#c9a84c] text-black text-xs uppercase tracking-widest font-medium hover:bg-[#e8c96b] transition-colors"
          >
            <ShoppingCart size={14} /> Add
          </button>
          <Link
            href={`/product/jewelry/${jewelry.id}`}
            className="flex-1 py-2 border border-white/20 text-white text-xs uppercase tracking-widest hover:border-white/50 transition-colors text-center"
          >
            Details
          </Link>
        </div>

        <div className={`text-xs font-medium ${jewelry.status === 'Available' ? 'text-green-400' : jewelry.status === 'Sold' ? 'text-red-400' : 'text-yellow-400'}`}>
          {jewelry.status}
        </div>
      </div>
    </motion.div>
  );
}
