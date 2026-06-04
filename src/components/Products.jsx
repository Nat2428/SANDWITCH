import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "The Golden Stack",
    desc: "Signature sandwich kami dengan triple layer roast beef, lelehan keju cheddar premium, sayuran segar, dan truffle mayo.",
    price: "Rp 55.000",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Spicy Chicken Katsu",
    desc: "Ayam katsu renyah dengan saus spicy gochujang, coleslaw segar, diapit dengan roti brioche yang lembut.",
    price: "Rp 45.000",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Mushroom Truffle Melt",
    desc: "Tumis jamur champignon dengan truffle oil, keju mozzarella yang meleleh sempurna, cocok untuk vegetarian.",
    price: "Rp 40.000",
    image: "https://images.unsplash.com/photo-1553909489-cd47ce7ea9aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function Products() {
  return (
    <section id="products" className="section-padding products-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">Menu <span className="text-gradient">Terbaik</span> Kami</h2>
          <p className="text-sub">Pilih sandwich favoritmu, dibuat fresh setiap ada pesanan.</p>
        </div>
        
        <div className="product-grid">
          {products.map((product, index) => (
            <motion.div 
              key={product.id} 
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="product-img-wrapper">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-content">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <a href="#checkout" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>
                    <ShoppingBag size={16} /> Pesan
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
