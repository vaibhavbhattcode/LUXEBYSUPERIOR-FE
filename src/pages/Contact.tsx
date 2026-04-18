import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getSiteContent } from "@/lib/store";
import { useStorage } from "@/hooks/useStorage";

export default function Contact() {
  const content = useStorage(getSiteContent);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Contact Us</h1>
          <p className="text-muted-foreground leading-relaxed">
            Our diamond specialists are available to assist you with inquiries, bespoke orders, and private showroom appointments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-card border border-border p-8 flex items-start gap-6 hover:border-primary/50 transition-colors">
              <div className="bg-background p-4 rounded-full text-primary shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-foreground mb-2">Headquarters</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {content.contactAddress}<br />
                  The Diamond Capital of the World
                </p>
              </div>
            </div>

            <div className="bg-card border border-border p-8 flex items-start gap-6 hover:border-primary/50 transition-colors">
              <div className="bg-background p-4 rounded-full text-primary shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-foreground mb-2">Phone</h3>
                <a href={`tel:${content.contactPhone}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  {content.contactPhone}
                </a>
              </div>
            </div>

            <div className="bg-card border border-border p-8 flex items-start gap-6 hover:border-primary/50 transition-colors">
              <div className="bg-background p-4 rounded-full text-primary shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-foreground mb-2">Email</h3>
                <a href={`mailto:${content.contactEmail}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  {content.contactEmail}
                </a>
              </div>
            </div>

            <a
              href={`https://wa.me/${content.contactWhatsApp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border p-8 flex items-start gap-6 hover:border-[#25D366] transition-colors group block"
            >
              <div className="bg-background p-4 rounded-full text-primary group-hover:text-[#25D366] transition-colors shrink-0">
                <FaWhatsapp size={24} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-foreground mb-2">WhatsApp</h3>
                <p className="text-muted-foreground text-sm group-hover:text-[#25D366] transition-colors">
                  +{content.contactWhatsApp}
                </p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="h-full min-h-[400px] border border-border relative bg-card p-2"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119067.9265583485!2d72.7831543!3d21.1701645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(80%) opacity(0.8)" }}
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 p-2"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
