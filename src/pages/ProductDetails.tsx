import { useEffect, useMemo, useRef, useState } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Film } from "lucide-react";
import { useStorage } from "@/hooks/useStorage";
import { getDiamonds, getJewelry, type Diamond, type Jewelry } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { optimizeCloudinaryUrl, splitMediaUrls } from "@/lib/media";

type MediaAsset = {
  type: "image" | "video";
  url: string;
};

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/$/, "");
const API_ORIGIN = API_BASE.replace(/\/api$/, "");

function resolveMediaUrl(url: string) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return `${API_ORIGIN}${url}`;
  return `${API_ORIGIN}/${url}`;
}

function buildMedia(product: Diamond | Jewelry) {
  const images = splitMediaUrls((product as Diamond).imageUrl).map((url) => ({ type: "image" as const, url }));
  const videos = splitMediaUrls((product as Diamond).videoUrl).map((url) => ({ type: "video" as const, url }));
  return { images, videos, assets: [...images, ...videos] };
}

function isDiamond(product: Diamond | Jewelry): product is Diamond {
  return "shape" in product && "certification" in product;
}

function isVideoUrl(url: string) {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url) || /youtube\.com|youtu\.be|vimeo\.com/i.test(url);
}

function isHostedVideoEmbed(url: string) {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url);
}

function getEmbedUrl(url: string) {
  const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]+)/i);
  if (youtubeMatch?.[1]) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch?.[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return url;
}

function MediaViewer({ asset, title }: { asset: MediaAsset; title: string }) {
  const mediaUrl = resolveMediaUrl(asset.url);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [asset.url]);

  if (asset.type === "video" || isVideoUrl(mediaUrl)) {
    const embedUrl = getEmbedUrl(mediaUrl);
    const shouldUseEmbed = isHostedVideoEmbed(mediaUrl);

    return (
      <div className="relative w-full aspect-square bg-black rounded-xl overflow-hidden border border-white/10 flex items-center justify-center">
        {!shouldUseEmbed ? (
          <video className="w-full h-full object-cover" src={mediaUrl} controls playsInline preload="metadata" poster="">
            Your browser does not support video playback.
          </video>
        ) : (
          <iframe
            className="w-full h-full"
            src={embedUrl}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square bg-black rounded-xl overflow-hidden border border-white/10 flex items-center justify-center">
      {!imageError ? (
        <img
          src={optimizeCloudinaryUrl(mediaUrl, 1600)}
          alt={title}
          className="relative z-10 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="text-xs uppercase tracking-widest text-primary/60">Image unavailable</div>
      )}
    </div>
  );
}

export default function ProductDetails() {
  const [match, params] = useRoute("/product/:kind/:id");
  const [, setLocation] = useLocation();
  const diamonds = useStorage(getDiamonds);
  const jewelry = useStorage(getJewelry);

  const product = useMemo(() => {
    if (!match) return undefined;
    if (params.kind === "diamond") return diamonds.find((item) => item.id === params.id);
    if (params.kind === "jewelry") return jewelry.find((item) => item.id === params.id);
    return undefined;
  }, [match, params, diamonds, jewelry]);

  useEffect(() => {
    if (!match) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [match, params?.kind, params?.id]);

  if (!match) return null;

  if (!product) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h1 className="font-serif text-4xl text-foreground mb-4">Product not found</h1>
          <p className="text-muted-foreground mb-8">The item you requested is no longer available.</p>
          <button
            onClick={() => setLocation(params.kind === "diamond" ? "/natural-diamonds" : "/jewelry")}
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary uppercase tracking-widest text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ArrowLeft size={16} /> Back to collection
          </button>
        </div>
      </div>
    );
  }

  const media = buildMedia(product);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [product.id, media.assets.length]);

  const activeMedia = media.assets[activeIndex];
  const canSlide = media.assets.length > 1;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? media.assets.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === media.assets.length - 1 ? 0 : prev + 1));
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40 || !canSlide) return;
    if (delta > 0) goPrev();
    else goNext();
  };

  const certificationLink = isDiamond(product)
    ? product.certification === "GIA"
      ? `https://www.gia.edu/report-check?reportno=${product.certificateNumber}`
      : `https://www.igi.org/reports/verify-your-report?r=${product.certificateNumber}`
    : undefined;

  return (
    <div className="min-h-screen bg-background pt-28 pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            onClick={() => setLocation(params.kind === "diamond" ? "/natural-diamonds" : "/jewelry")}
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary/70 hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <Link href="/request-inquiry" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            Request Inquiry
          </Link>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.95fr)] gap-6 xl:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 min-w-0"
          >
            <div className="flex flex-wrap gap-2">
              {isDiamond(product) ? (
                <>
                  <Badge variant="outline" className="border-primary/30 text-primary uppercase tracking-widest">{product.type}</Badge>
                  {product.status && <Badge variant="outline" className="border-white/20 text-white/70 uppercase tracking-widest">{product.status}</Badge>}
                  {product.tag && <Badge variant="outline" className="border-white/20 text-white/70 uppercase tracking-widest">{product.tag}</Badge>}
                </>
              ) : (
                <>
                  <Badge variant="outline" className="border-primary/30 text-primary uppercase tracking-widest">{product.category}</Badge>
                  {product.status && <Badge variant="outline" className="border-white/20 text-white/70 uppercase tracking-widest">{product.status}</Badge>}
                </>
              )}
            </div>

            <div className="space-y-4">
              {media.assets.length > 0 ? (
                <>
                  <div className="max-w-[460px] mx-auto w-full flex items-center justify-between text-xs text-muted-foreground uppercase tracking-widest">
                    <span>Media Gallery</span>
                    <span>{activeIndex + 1} / {media.assets.length}</span>
                  </div>

                  <div className="relative max-w-[460px] mx-auto w-full" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
                    {activeMedia ? (
                      <MediaViewer
                        asset={activeMedia}
                        title={`${product.name} ${activeMedia.type} ${activeIndex + 1}`}
                      />
                    ) : null}

                    {canSlide && (
                      <>
                        <button
                          type="button"
                          onClick={goPrev}
                          className="absolute z-30 left-2 sm:left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/85 border border-white/45 text-white shadow-lg shadow-black/60 flex items-center justify-center hover:border-primary hover:text-primary hover:bg-black transition-colors"
                          aria-label="Previous media"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="absolute z-30 right-2 sm:right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/85 border border-white/45 text-white shadow-lg shadow-black/60 flex items-center justify-center hover:border-primary hover:text-primary hover:bg-black transition-colors"
                          aria-label="Next media"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  {canSlide && (
                    <div className="max-w-[460px] mx-auto w-full grid grid-cols-6 gap-2">
                      {media.assets.map((asset, index) => {
                        const isActive = index === activeIndex;
                        return (
                          <button
                            key={`${asset.url}-${index}`}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className={`relative h-12 sm:h-14 w-full rounded overflow-hidden border ${
                              isActive ? "border-primary" : "border-white/20"
                            }`}
                            aria-label={`Open media ${index + 1}`}
                          >
                            {asset.type === "image" ? (
                              <img
                                src={optimizeCloudinaryUrl(resolveMediaUrl(asset.url), 300)}
                                alt={`Thumbnail ${index + 1}`}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full bg-black flex items-center justify-center text-primary/90">
                                <Film size={18} />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <div className="aspect-square rounded-xl border border-white/10 bg-gradient-to-br from-[#1a1400] via-black to-[#090600] flex items-center justify-center text-primary/40">
                  No media available
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-6 bg-card/60 backdrop-blur border border-border rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24"
          >
            <div>
              <p className="text-primary uppercase tracking-[0.25em] text-xs mb-3">Product Details</p>
              <h1 className="font-serif text-4xl text-foreground mb-4">{product.name}</h1>
              {isDiamond(product) ? (
                <p className="text-muted-foreground leading-relaxed">{product.shape} cut diamond, selected for brilliance and precision.</p>
              ) : (
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              {isDiamond(product) ? (
                <>
                  <Detail label="Carat" value={`${product.carat} ct`} />
                  <Detail label="Shape" value={product.shape} />
                  <Detail label="Color" value={product.color} />
                  <Detail label="Clarity" value={product.clarity} />
                  <Detail label="Cut" value={product.cut} />
                  <Detail label="Cert" value={product.certification} />
                  <Detail label="Polish" value={product.polish || "-"} />
                  <Detail label="Symmetry" value={product.symmetry || "-"} />
                  <Detail label="Fluor" value={product.fluorescence || "-"} />
                  <Detail label="Certificate" value={`#${product.certificateNumber}`} full />
                </>
              ) : (
                <>
                  <Detail label="Category" value={product.category} />
                  <Detail label="Diamond Type" value={product.diamondType} />
                  <Detail label="Gold" value={product.goldType} />
                  <Detail label="Size" value={product.size || "-"} />
                  <Detail label="Status" value={product.status} />
                  <Detail label="Price" value={product.price ? `${product.price}` : "On request"} full />
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={params.kind === "diamond" ? `/request-inquiry?diamondId=${product.id}` : `/request-inquiry?jewelryId=${product.id}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors"
              >
                Request Inquiry
              </Link>

              {certificationLink && (
                <a
                  href={certificationLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/15 text-foreground uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-colors"
                >
                  View Certificate <ExternalLink size={14} />
                </a>
              )}
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, full = false }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{label}</div>
      <div className="text-foreground font-medium break-words">{value}</div>
    </div>
  );
}
