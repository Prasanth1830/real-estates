import logo from './logo.svg';
import './App.css';

export default function RealEstateSite() {
  const properties = [
    { id: 1, title: 'Sunset Villa', price: '$850K', beds: 4, img: '🏡' },
    { id: 2, title: 'Downtown Loft', price: '$620K', beds: 2, img: '🏢' },
    { id: 3, title: 'Beachfront Home', price: '$1.2M', beds: 5, img: '🏖️' },
    { id: 4, title: 'Modern Apartment', price: '$450K', beds: 3, img: '🏗️' },
  ];

  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
        'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
        sans-serif;
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #f0f4f8, #ffffff)' }}>
        {/* Header */}
        <header style={{ background: '#1e3a8a', color: 'white', padding: '24px 0', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>🏠</span>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold' }}>Elite Properties</h1>
          </div>
        </header>

        {/* Main Content */}
        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingLeft: '16px', paddingRight: '16px', paddingTop: '48px', paddingBottom: '48px' }}>
          
          {/* Hero Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '48px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Find Your Dream Home
              </h2>
              <p style={{ color: '#4b5563', marginBottom: '24px', lineHeight: '1.6' }}>
                Discover premium properties handpicked by our expert brokers. Your perfect home awaits.
              </p>
              <button style={{ background: '#1e3a8a', color: 'white', padding: '12px 32px', borderRadius: '8px', border: 'none', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'background 0.3s' }} onMouseOver={(e) => e.target.style.background = '#1e40af'} onMouseOut={(e) => e.target.style.background = '#1e3a8a'}>
                Browse Listings
              </button>
            </div>
            <div style={{ fontSize: '80px', textAlign: 'center' }}>🏠</div>
          </div>

          {/* Properties Grid */}
          <div style={{ marginBottom: '48px' }}>
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>Featured Properties</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
              {properties.map((prop) => (
                <div
                  key={prop.id}
                  style={{
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    padding: '16px',
                    cursor: 'pointer',
                    transition: 'box-shadow 0.3s',
                  }}
                  onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 20px 25px rgba(0,0,0,0.15)'}
                  onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'}
                >
                  <div style={{ fontSize: '56px', textAlign: 'center', marginBottom: '12px' }}>{prop.img}</div>
                  <h4 style={{ fontWeight: 'bold', fontSize: '18px', color: '#1f2937', marginBottom: '8px' }}>{prop.title}</h4>
                  <p style={{ color: '#1e3a8a', fontWeight: 'bold', fontSize: '20px', marginBottom: '8px' }}>{prop.price}</p>
                  <p style={{ color: '#4b5563', fontSize: '14px' }}>🛏️ {prop.beds} Bedrooms</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', background: '#f3f4f6', padding: '32px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '28px' }}>📞</span>
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937' }}>Call Us</h4>
                <p style={{ color: '#4b5563' }}>(555) 123-4567</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '28px' }}>✉️</span>
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937' }}>Email</h4>
                <p style={{ color: '#4b5563' }}>info@eliteprops.com</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '28px' }}>📍</span>
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#1f2937' }}>Location</h4>
                <p style={{ color: '#4b5563' }}>123 Property Ave, City</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ background: '#1f2937', color: 'white', textAlign: 'center', padding: '24px 0', marginTop: '48px' }}>
          <p>© 2025 Elite Properties. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}