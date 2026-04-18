import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { getSiteContent } from "@/lib/store";
import { useStorage } from "@/hooks/useStorage";

export function WhatsAppButton() {
  const whatsapp = useStorage(getSiteContent).contactWhatsApp.replace(/\D/g, '') || '919999999999';

  return (
    <motion.a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      data-testid="btn-whatsapp"
    >
      <FaWhatsapp size={28} />
      <span className="absolute right-full mr-4 bg-card text-foreground px-3 py-1.5 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-border shadow-md pointer-events-none">
        Chat with an Expert
      </span>
    </motion.a>
  );
}
