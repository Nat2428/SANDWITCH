import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function Checkout() {
  // Replace with the user's actual WhatsApp number later
  const phoneNumber = "6285817049310";
  const defaultMessage = "Halo CravingBites! Saya ingin memesan sandwich. Boleh minta menu lengkapnya?";

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`, '_blank');
  };

  return (
    <section id="checkout" className="section-padding checkout-section">
      <div className="container">
        <motion.div 
          className="checkout-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">Siap Untuk <span className="text-gradient">Mencicipi?</span></h2>
          <p className="text-sub" style={{ margin: '0 auto 2.5rem' }}>
            Saat ini pemesanan dan pembayaran dilakukan secara langsung via WhatsApp agar kami bisa memberikan pelayanan terbaik dan memastikan pesananmu fresh! Pembayaran bisa transfer bank atau e-wallet (GoPay/OVO/Dana) langsung ke kami.
          </p>
          <button onClick={handleWhatsAppClick} className="btn btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
            Pesan via WhatsApp <Send size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
