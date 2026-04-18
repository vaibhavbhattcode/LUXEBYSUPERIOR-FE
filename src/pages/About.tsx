import { motion } from "framer-motion";
import { getSiteContent } from "@/lib/store";
import { useStorage } from "@/hooks/useStorage";

export default function About() {
  const content = useStorage(getSiteContent);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6 leading-tight">
              A Legacy of <span className="text-primary italic">Brilliance</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-8 whitespace-pre-line">
              {content.aboutText}
            </p>
            <div className="w-24 h-px bg-primary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-card border border-border p-4 relative z-10 flex items-center justify-center overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0a0800 0%, #1a1200 50%, #0a0800 100%)' }}
            >
              <svg viewBox="0 0 300 400" className="w-full h-full opacity-30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="150,30 250,110 220,370 80,370 50,110" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
                <polygon points="150,30 250,110 150,150 50,110" fill="#c9a84c" fillOpacity="0.3" stroke="#c9a84c" strokeWidth="1"/>
                <polygon points="150,150 250,110 220,370 80,370 50,110" fill="#c9a84c" fillOpacity="0.08"/>
                <line x1="150" y1="30" x2="150" y2="150" stroke="#c9a84c" strokeWidth="0.8"/>
                <line x1="50" y1="110" x2="250" y2="110" stroke="#c9a84c" strokeWidth="0.8"/>
                <line x1="80" y1="370" x2="150" y2="150" stroke="#c9a84c" strokeWidth="0.8"/>
                <line x1="220" y1="370" x2="150" y2="150" stroke="#c9a84c" strokeWidth="0.8"/>
                <polygon points="150,60 220,120 200,350 100,350 80,120" stroke="#c9a84c" strokeWidth="0.4" fill="none" opacity="0.5"/>
                <polygon points="150,90 190,130 175,330 125,330 110,130" stroke="#c9a84c" strokeWidth="0.3" fill="none" opacity="0.4"/>
              </svg>
              <div className="absolute inset-0 flex items-end p-8">
                <p className="font-serif text-primary text-xl italic">"Every facet tells a story of mastery."</p>
              </div>
            </div>
            <div className="absolute top-12 -right-12 w-full h-full border border-primary/30 z-0 hidden lg:block" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-y border-border py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6"
          >
            <div className="font-serif text-5xl text-primary mb-2">10,000+</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Diamonds Sold</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 border-y md:border-y-0 md:border-x border-border"
          >
            <div className="font-serif text-5xl text-primary mb-2">50+</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Countries Served</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-6"
          >
            <div className="font-serif text-3xl text-primary mb-4 flex items-center justify-center gap-2">
              <span>GIA</span>
              <span className="text-foreground/20">&amp;</span>
              <span>IGI</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Certified Stones</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
