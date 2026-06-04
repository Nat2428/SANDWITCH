export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <a href="#" className="logo" style={{ justifyContent: 'center' }}>
            <span className="text-gradient">Craving</span>Bites
          </a>
        </div>
        <p>&copy; {new Date().getFullYear()} CravingBites. All rights reserved.</p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.7 }}>Premium Artisan Sandwich</p>
      </div>
    </footer>
  );
}
