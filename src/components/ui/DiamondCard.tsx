import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Diamond } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { getPrimaryMediaUrl, optimizeCloudinaryUrl } from "@/lib/media";

function DiamondSVG({ shape }: { shape: string }) {
  const s = shape.toLowerCase();

  if (s === 'round') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="100,20 140,60 160,100 140,140 100,180 60,140 40,100 60,60" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <polygon points="100,20 140,60 100,80 60,60" fill="#c9a84c" fillOpacity="0.1" stroke="#c9a84c" strokeWidth="0.8"/>
        <polygon points="100,80 140,60 160,100 140,140 100,160 60,140 40,100 60,60" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="100" y1="20" x2="100" y2="80" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="60" y1="60" x2="140" y2="60" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="40" y1="100" x2="160" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="60" y1="140" x2="140" y2="140" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="100" y1="160" x2="100" y2="80" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'emerald') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="60,30 140,30 170,60 170,140 140,170 60,170 30,140 30,60" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <polygon points="70,45 130,45 155,60 155,140 130,155 70,155 45,140 45,60" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="0.8"/>
        <polygon points="80,60 120,60 140,80 140,120 120,140 80,140 60,120 60,80" fill="#c9a84c" fillOpacity="0.08" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="60" y1="30" x2="70" y2="45" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="140" y1="30" x2="130" y2="45" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="170" y1="60" x2="155" y2="60" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="170" y1="140" x2="155" y2="140" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="140" y1="170" x2="130" y2="155" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="60" y1="170" x2="70" y2="155" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="30" y1="60" x2="45" y2="60" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="30" y1="140" x2="45" y2="140" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'princess') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="30" width="140" height="140" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <rect x="50" y="50" width="100" height="100" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="30" y1="30" x2="50" y2="50" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="170" y1="30" x2="150" y2="50" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="170" y1="170" x2="150" y2="150" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="30" y1="170" x2="50" y2="150" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="30" y1="100" x2="170" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="100" y1="30" x2="100" y2="170" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'oval') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="100" rx="65" ry="85" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <ellipse cx="100" cy="100" rx="48" ry="64" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="0.8"/>
        <polygon points="100,15 135,50 135,150 100,185 65,150 65,50" fill="none" stroke="#c9a84c" strokeWidth="0.5" strokeDasharray="3,3"/>
        <line x1="35" y1="100" x2="65" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="135" y1="100" x2="165" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'cushion') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100,25 Q170,25 175,100 Q170,175 100,175 Q30,175 25,100 Q30,25 100,25 Z" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <path d="M100,50 Q145,50 150,100 Q145,150 100,150 Q55,150 50,100 Q55,50 100,50 Z" fill="#c9a84c" fillOpacity="0.06" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="100" y1="25" x2="100" y2="175" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="25" y1="100" x2="175" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'pear') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100,20 Q145,20 160,60 Q175,100 160,145 L100,180 L40,145 Q25,100 40,60 Q55,20 100,20 Z" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <path d="M100,45 Q135,45 148,75 Q158,105 148,135 L100,165 L52,135 Q42,105 52,75 Q65,45 100,45 Z" fill="#c9a84c" fillOpacity="0.06" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="100" y1="20" x2="100" y2="180" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  if (s === 'marquise') {
    return (
      <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100,20 Q170,60 170,100 Q170,140 100,180 Q30,140 30,100 Q30,60 100,20 Z" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
        <path d="M100,40 Q155,70 155,100 Q155,130 100,160 Q45,130 45,100 Q45,70 100,40 Z" fill="#c9a84c" fillOpacity="0.06" stroke="#c9a84c" strokeWidth="0.8"/>
        <line x1="100" y1="20" x2="100" y2="180" stroke="#c9a84c" strokeWidth="0.5"/>
        <line x1="30" y1="100" x2="170" y2="100" stroke="#c9a84c" strokeWidth="0.5"/>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,20 180,80 150,180 50,180 20,80" fill="none" stroke="#c9a84c" strokeWidth="1.5"/>
      <polygon points="100,20 180,80 100,70 20,80" fill="#c9a84c" fillOpacity="0.1" stroke="#c9a84c" strokeWidth="0.8"/>
      <polygon points="100,70 180,80 150,180 50,180 20,80" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="0.8"/>
      <line x1="100" y1="20" x2="100" y2="70" stroke="#c9a84c" strokeWidth="0.5"/>
      <line x1="20" y1="80" x2="180" y2="80" stroke="#c9a84c" strokeWidth="0.5"/>
      <line x1="50" y1="180" x2="100" y2="70" stroke="#c9a84c" strokeWidth="0.5"/>
      <line x1="150" y1="180" x2="100" y2="70" stroke="#c9a84c" strokeWidth="0.5"/>
    </svg>
  );
}

const statusColors: Record<string, string> = {
  Available: 'bg-green-900/40 text-green-400 border-green-800/50',
  Sold: 'bg-red-900/40 text-red-400 border-red-800/50',
  Hold: 'bg-yellow-900/40 text-yellow-400 border-yellow-800/50',
};

const tagColors: Record<string, string> = {
  'New Arrival': 'bg-blue-900/40 text-blue-300 border-blue-800/50',
  'Hot Deal': 'bg-orange-900/40 text-orange-300 border-orange-800/50',
};

export function DiamondCard({ diamond, index }: { diamond: Diamond; index: number }) {
  const primaryImage = getPrimaryMediaUrl(diamond.imageUrl);
  const [imageFailed, setImageFailed] = useState(false);
  const hasDisplayImage = Boolean(primaryImage) && !imageFailed;
  const isGIA = diamond.certification === "GIA";
  const certLink = isGIA
    ? `https://www.gia.edu/report-check?reportno=${diamond.certificateNumber}`
    : `https://www.igi.org/reports/verify-your-report?r=${diamond.certificateNumber}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-card border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden"
      data-testid={`card-diamond-${diamond.id}`}
    >
      <Link
        href={`/product/diamond/${diamond.id}`}
        aria-label={`View details for ${diamond.name}`}
        className="absolute inset-0 z-10"
      />

      <div className="aspect-square bg-black overflow-hidden flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1400] via-black to-[#0a0800]" />
        {hasDisplayImage ? (
          <img
            src={optimizeCloudinaryUrl(primaryImage, 900)}
            alt={diamond.name}
            onError={() => setImageFailed(true)}
            className="absolute inset-0 object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            loading="lazy"
          />
        ) : null}
        {!hasDisplayImage ? (
          <div className="relative z-10 flex flex-col items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <DiamondSVG shape={diamond.shape} />
            <div className="mt-2 w-8 h-px bg-primary/40 mx-auto" />
          </div>
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20 pointer-events-none">
          {diamond.status && (
            <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 border font-medium ${statusColors[diamond.status] || ''}`}>
              {diamond.status}
            </span>
          )}
          {diamond.tag && (
            <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 border font-medium ${tagColors[diamond.tag] || ''}`}>
              {diamond.tag}
            </span>
          )}
        </div>
      </div>

      <div className="relative z-20 p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-serif text-xl text-foreground mb-1">{diamond.name}</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">{diamond.shape}</p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary uppercase text-xs tracking-wider shrink-0 ml-2">
            {diamond.carat} ct
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-y-4 gap-x-2 text-sm border-t border-b border-border/50 py-4 mb-4">
          <div>
            <span className="text-muted-foreground block text-xs uppercase mb-1">Color</span>
            <span className="text-foreground font-medium">{diamond.color}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-xs uppercase mb-1">Clarity</span>
            <span className="text-foreground font-medium">{diamond.clarity}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-xs uppercase mb-1">Cut</span>
            <span className="text-foreground font-medium">{diamond.cut}</span>
          </div>
          {diamond.polish && (
            <div>
              <span className="text-muted-foreground block text-xs uppercase mb-1">Polish</span>
              <span className="text-foreground font-medium text-xs">{diamond.polish}</span>
            </div>
          )}
          {diamond.symmetry && (
            <div>
              <span className="text-muted-foreground block text-xs uppercase mb-1">Symmetry</span>
              <span className="text-foreground font-medium text-xs">{diamond.symmetry}</span>
            </div>
          )}
          {diamond.fluorescence && (
            <div>
              <span className="text-muted-foreground block text-xs uppercase mb-1">Fluor</span>
              <span className="text-foreground font-medium text-xs">{diamond.fluorescence}</span>
            </div>
          )}
        </div>

        {diamond.price && (
          <div className="text-primary font-serif text-lg mb-3">{diamond.price}</div>
        )}

        <div className="flex items-center justify-between mb-5">
          <span className="text-xs uppercase text-muted-foreground tracking-widest">Certificate</span>
          <span className="text-sm font-medium flex items-center gap-2">
            {diamond.certification}
            <span className="text-xs text-muted-foreground">#{diamond.certificateNumber}</span>
          </span>
        </div>

        <div className="flex gap-3">
          <a
            href={certLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center py-3 border border-border hover:border-primary text-xs uppercase tracking-widest transition-colors text-foreground hover:text-primary"
            data-testid={`btn-view-cert-${diamond.id}`}
          >
            View Cert
          </a>
          <Link
            href={`/request-inquiry?diamondId=${diamond.id}`}
            className="flex-1 text-center py-3 bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest transition-colors"
            data-testid={`btn-req-price-${diamond.id}`}
          >
            Inquire
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
