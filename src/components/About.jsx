import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="heading-md" style={{ position: 'relative', zIndex: 1, marginBottom: '1rem' }}>
              "Bukan sekadar roti isi. Ini adalah <span className="text-gradient">mahakarya rasa</span>."
            </h3>
            <p className="text-sub" style={{ position: 'relative', zIndex: 1 }}>- Founder, CravingBites</p>
          </motion.div>
          
          <motion.div 
            className="story-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Asal Usul <span className="text-gradient">CravingBites</span></h2>
            <p>
              Semua berawal dari sebuah dapur kecil dan kegemaran mendalam terhadap kuliner. Kami menyadari bahwa sandwich seringkali dianggap sebagai makanan cepat saji yang membosankan dan kurang inovasi.
            </p>
            <p>
              Dari sana, kami memiliki satu misi sederhana: <strong>Mendefinisikan ulang pengalaman makan sandwich</strong>. Kami mulai bereksperimen dengan memanggang roti artisan sendiri, memilih daging kualitas premium, dan meracik saus rahasia yang tak bisa ditemukan di tempat lain.
            </p>
            <p>
              Kini, sandwich kami tidak hanya mengisi perut yang lapar, tapi juga memanjakan lidah para pecinta kuliner. Setiap gigitan menceritakan dedikasi kami pada rasa dan kualitas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
