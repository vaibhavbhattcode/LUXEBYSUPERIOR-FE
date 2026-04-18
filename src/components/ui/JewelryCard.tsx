import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Jewelry } from "@/lib/store";
import { getPrimaryMediaUrl, optimizeCloudinaryUrl } from "@/lib/media";

function JewelryPlaceholder({ category }: { category: string }) {
  const cat = category.toLowerCase();

  if (cat === 'rings') {
    return (
      <svg viewBox="0 0 200 200" className="w-24 h-24 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="55" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
        <circle cx="100" cy="100" r="40" stroke="#c9a84c" strokeWidth="0.8" fill="#c9a84c" fillOpacity="0.05"/>
        <polygon points="100,45 115,55 115,75 100,80 85,75 85,55" fill="#c9a84c" fillOpacity="0.15" stroke="#c9a84c" strokeWidth="0.8"/>
        <polygon points="100,45 115,55 100,60 85,55" fill="#c9a84c" fillOpacity="0.3" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (cat === 'bracelets') {
    return (
      <svg viewBox="0 0 200 200" className="w-24 h-24 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 30 100 Q 30 40 100 40 Q 170 40 170 100 Q 170 160 100 160 Q 30 160 30 100" stroke="#c9a84c" strokeWidth="10" fill="none" strokeLinecap="round"/>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x = 100 + 58 * Math.cos(rad);
          const y = 100 + 58 * Math.sin(rad) * 0.65;

          return <circle key={angle} cx={x} cy={y} r="4" fill="#c9a84c" fillOpacity="0.35" />;
        })}
      </svg>
    );
  }

  if (cat === 'earrings') {
    return (
      <svg viewBox="0 0 200 200" className="w-24 h-24 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="70" cy="50" r="12" stroke="#c9a84c" strokeWidth="1.5" fill="#c9a84c" fillOpacity="0.1"/>
        <polygon points="70,62 80,120 70,160 60,120" stroke="#c9a84c" strokeWidth="1.2" fill="#c9a84c" fillOpacity="0.1"/>
        <circle cx="130" cy="50" r="12" stroke="#c9a84c" strokeWidth="1.5" fill="#c9a84c" fillOpacity="0.1"/>
        <polygon points="130,62 140,120 130,160 120,120" stroke="#c9a84c" strokeWidth="1.2" fill="#c9a84c" fillOpacity="0.1"/>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className="w-24 h-24 opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="80" rx="10" ry="10" stroke="#c9a84c" strokeWidth="1.5" fill="#c9a84c" fillOpacity="0.2"/>
      <path d="M 90 80 L 60 150 L 100 170 L 140 150 L 110 80" stroke="#c9a84c" strokeWidth="1.5" fill="#c9a84c" fillOpacity="0.08"/>
      <path d="M 100 40 L 100 70" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="100" cy="35" r="5" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
    </svg>
  );
}

export function JewelryCard({ jewelry, index }: { jewelry: Jewelry; index: number }) {
  const primaryImage = getPrimaryMediaUrl(jewelry.imageUrl);
  const [imageFailed, setImageFailed] = useState(false);
  const hasDisplayImage = Boolean(primaryImage) && !imageFailed;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-card border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden"
      data-testid={`card-jewelry-${jewelry.id}`}
    >
      <Link
        href={`/product/jewelry/${jewelry.id}`}
        aria-label={`View details for ${jewelry.name}`}
        className="absolute inset-0 z-10"
      />

      <div className="aspect-[4/5] bg-black overflow-hidden relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1200] via-black to-[#080600]" />
        {hasDisplayImage ? (
          <img
            src={optimizeCloudinaryUrl(primaryImage, 900)}
            alt={jewelry.name}
            onError={() => setImageFailed(true)}
            className="absolute inset-0 object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            loading="lazy"
          />
        ) : null}
        {!hasDisplayImage ? (
          <div className="relative z-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <JewelryPlaceholder category={jewelry.category} />
          </div>
        ) : null}
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <span className="bg-background/80 backdrop-blur text-xs uppercase tracking-widest px-3 py-1 border border-border text-foreground">
            {jewelry.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
      </div>

      <div className="relative z-20 p-6 text-center">
        <h3 className="font-serif text-xl text-foreground mb-2">{jewelry.name}</h3>
        <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6">
          {jewelry.diamondType === 'natural' ? 'Natural Diamonds' : 'Lab-Grown Diamonds'}
        </p>

        <Link
          href={`/request-inquiry?jewelryId=${jewelry.id}`}
          className="inline-block px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-widest transition-all duration-300"
          data-testid={`btn-inquire-jewelry-${jewelry.id}`}
        >
          Inquire Now
        </Link>
      </div>
    </motion.div>
  );
}
