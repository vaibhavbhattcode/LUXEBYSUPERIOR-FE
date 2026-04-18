import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { getDiamonds, getSiteContent, getJewelry } from "@/lib/store";
import { DiamondCard } from "@/components/ui/DiamondCard";
import { JewelryCard } from "@/components/ui/JewelryCard";
import { Sparkles, Shield, Truck, Award } from "lucide-react";
import { useStorage } from "@/hooks/useStorage";

function DiamondSVGHero() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full opacity-20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="200,30 340,120 300,360 100,360 60,120" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
      <polygon points="200,30 340,120 200,160 60,120" fill="#c9a84c" fillOpacity="0.15" stroke="#c9a84c" strokeWidth="1"/>
      <polygon points="200,160 340,120 300,360 100,360 60,120" fill="#c9a84c" fillOpacity="0.05" stroke="#c9a84c" strokeWidth="1"/>
      <line x1="200" y1="30" x2="200" y2="160" stroke="#c9a84c" strokeWidth="0.8"/>
      <line x1="60" y1="120" x2="340" y2="120" stroke="#c9a84c" strokeWidth="0.8"/>
      <line x1="100" y1="360" x2="200" y2="160" stroke="#c9a84c" strokeWidth="0.8"/>
      <line x1="300" y1="360" x2="200" y2="160" stroke="#c9a84c" strokeWidth="0.8"/>
      <polygon points="200,60 300,130 270,340 130,340 100,130" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.4"/>
      <polygon points="200,90 260,140 240,320 160,320 140,140" stroke="#c9a84c" strokeWidth="0.3" fill="none" opacity="0.3"/>
    </svg>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredDiamonds = useStorage(getDiamonds).slice(0, 3);
  const featuredJewelry = useStorage(getJewelry).slice(0, 3);
  const content = useStorage(getSiteContent);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
        <motion.div
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0800] via-[#050400] to-[#0f0a00]" />
          <div className="absolute inset-0 flex items-center justify-center opacity-60 sm:opacity-100">
            <DiamondSVGHero />
          </div>
          <div className="absolute inset-0 bg-radial-gradient" style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)'
          }} />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 container mx-auto px-4 sm:px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <span className="text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[11px] sm:text-xs md:text-sm block mb-5 sm:mb-8">
              Surat &bull; India &bull; Established 2008
            </span>
            <h1 className="font-serif text-[clamp(2.5rem,12vw,7rem)] md:text-7xl lg:text-8xl text-foreground mb-5 sm:mb-8 leading-[0.9] sm:leading-[1.05] tracking-tight max-w-[12ch] mx-auto">
              {content.heroTitle}
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-xl sm:max-w-2xl mx-auto mb-8 sm:mb-14 font-light leading-relaxed px-2 sm:px-0">
              {content.heroTagline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-5 max-w-md mx-auto sm:max-w-none">
              <Link
                href="/natural-diamonds"
                className="px-6 sm:px-10 py-4 bg-primary text-primary-foreground uppercase tracking-widest text-xs hover:bg-primary/90 transition-all duration-300 w-full sm:w-auto text-center"
                data-testid="btn-explore-diamonds"
              >
                Explore Diamonds
              </Link>
              <Link
                href="/request-inquiry"
                className="px-6 sm:px-10 py-4 border border-primary/60 text-primary uppercase tracking-widest text-xs hover:border-primary hover:bg-primary/10 transition-all duration-300 w-full sm:w-auto text-center"
                data-testid="btn-request-quote"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-muted-foreground text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-primary/60 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 md:py-24 border-y border-border/30" style={{ background: 'linear-gradient(180deg, #050400 0%, #080600 100%)' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 divide-y md:divide-y-0 md:divide-x divide-border/30">
            {[
              {
                icon: Award,
                title: "GIA & IGI Certified",
                desc: "Every diamond independently graded by the world's foremost gemological laboratories.",
              },
              {
                icon: Shield,
                title: "Direct from Manufacturer",
                desc: "Sourced and crafted in our Surat facility — eliminating intermediaries for exceptional value.",
              },
              {
                icon: Truck,
                title: "Worldwide Secure Shipping",
                desc: "Fully insured, expedited global delivery to your door or private showroom.",
              },
              {
                icon: Sparkles,
                title: "Master Craftsmanship",
                desc: "Artisanal designs executed with 15+ years of experience in fine jewelry creation.",
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="px-6 sm:px-8 py-10 sm:py-12 text-center flex flex-col items-center"
                >
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
                  <h3 className="font-serif text-lg text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Diamonds */}
      <section className="py-20 sm:py-24 md:py-32 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-primary uppercase tracking-[0.3em] text-xs block mb-4">Our Collection</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-6">Natural Diamonds</h2>
          <div className="w-20 h-px bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredDiamonds.map((diamond, idx) => (
            <DiamondCard key={diamond.id} diamond={diamond} index={idx} />
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/natural-diamonds"
            className="inline-block px-8 sm:px-10 py-4 border border-border text-foreground hover:border-primary hover:text-primary uppercase tracking-widest text-xs transition-all duration-300"
            data-testid="btn-view-all-diamonds"
          >
            View All Diamonds
          </Link>
        </div>
      </section>

      {/* Featured Jewelry */}
      <section className="py-20 sm:py-24 md:py-32 border-y border-border/30" style={{ background: 'linear-gradient(180deg, #060500 0%, #0a0800 100%)' }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <span className="text-primary uppercase tracking-[0.3em] text-xs block mb-4">Artisan Creations</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-6">Fine Jewelry</h2>
            <div className="w-20 h-px bg-primary mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredJewelry.map((jewelry, idx) => (
              <JewelryCard key={jewelry.id} jewelry={jewelry} index={idx} />
            ))}
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <Link
              href="/jewelry"
              className="inline-block px-8 sm:px-10 py-4 border border-border text-foreground hover:border-primary hover:text-primary uppercase tracking-widest text-xs transition-all duration-300"
            >
              View All Jewelry
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 border-b border-border/30" style={{ background: 'linear-gradient(180deg, #050400 0%, #080600 100%)' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { number: "10,000+", label: "Diamonds Sold" },
              { number: "50+", label: "Countries Served" },
              { number: "16+", label: "Years Experience" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="font-serif text-5xl md:text-6xl text-primary mb-3">{stat.number}</div>
                <div className="text-muted-foreground text-xs uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.12) 0%, rgba(0,0,0,0.9) 60%, #050400 100%)'
        }} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg viewBox="0 0 800 400" className="w-full h-full opacity-[0.04]" fill="none">
            <polygon points="400,20 720,150 640,380 160,380 80,150" stroke="#c9a84c" strokeWidth="1"/>
            <polygon points="400,20 720,150 400,200 80,150" fill="#c9a84c" fillOpacity="1"/>
          </svg>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary uppercase tracking-[0.3em] text-xs block mb-6">Bespoke Creation</span>
            <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-6 leading-tight">
              Commission a<br /><em className="text-primary/90">Masterpiece</em>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 font-light leading-relaxed max-w-xl mx-auto">
              Our master artisans will collaborate with you to create a one-of-a-kind piece that tells your story.
            </p>
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-primary text-primary-foreground uppercase tracking-widest text-xs hover:bg-primary/90 transition-all duration-300"
              data-testid="btn-speak-artisan"
            >
              Speak to an Artisan
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
