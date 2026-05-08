import React from 'react';

function AboutUs() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a3a1a 0%, #2d5a27 50%, #1a3a1a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 20px',
      fontFamily: "'Lato', sans-serif",
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        background: 'rgba(245, 240, 232, 0.97)',
        borderRadius: '20px',
        padding: '60px',
        boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '56px' }}>🌿</span>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '42px',
            color: '#2d5a27',
            margin: '16px 0 8px',
            letterSpacing: '-0.5px',
          }}>
            About Paradise Nursery
          </h1>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#c8a96e',
            margin: '0 auto',
            borderRadius: '2px',
          }} />
        </div>

        <div style={{ color: '#3a3a3a', lineHeight: '1.9', fontSize: '16px' }}>
          <p style={{ marginBottom: '24px' }}>
            Welcome to <strong style={{ color: '#2d5a27' }}>Paradise Nursery</strong> — your trusted destination
            for premium houseplants, botanical wellness, and green living. Founded with a deep love for
            nature and a mission to bring the outdoors inside, we have been cultivating beauty and
            well-being one plant at a time since 2010.
          </p>

          <p style={{ marginBottom: '24px' }}>
            Our carefully curated collection spans three rich categories: <strong>aromatic plants</strong> that
            fill your home with natural fragrance, <strong>medicinal plants</strong> with healing properties
            rooted in centuries of tradition, and <strong>air-purifying plants</strong> that cleanse your living
            spaces and promote healthier breathing.
          </p>

          <p style={{ marginBottom: '32px' }}>
            Every plant in our nursery is grown with care, sourced responsibly, and selected by our team
            of expert horticulturalists. Whether you are a seasoned plant parent or just beginning your
            green journey, we are here to help you find the perfect companion for your home.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            marginTop: '40px',
          }}>
            {[
              { icon: '🌱', label: 'Plants Available', value: '200+' },
              { icon: '🏡', label: 'Happy Customers', value: '15,000+' },
              { icon: '🌍', label: 'Countries Served', value: '30+' },
            ].map((stat) => (
              <div key={stat.label} style={{
                background: '#2d5a27',
                borderRadius: '12px',
                padding: '24px 16px',
                textAlign: 'center',
                color: '#f5f0e8',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '28px',
                  fontWeight: '700',
                  color: '#c8a96e',
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '13px', opacity: 0.85, marginTop: '4px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: '48px',
          padding: '28px',
          background: '#f0ebe0',
          borderRadius: '12px',
          borderLeft: '4px solid #c8a96e',
        }}>
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '18px',
            color: '#2d5a27',
            fontStyle: 'italic',
            margin: 0,
            lineHeight: '1.7',
          }}>
            "Our mission is simple: to connect people with plants that heal, inspire, and transform
            everyday spaces into personal paradises."
          </p>
          <p style={{ margin: '12px 0 0', fontSize: '14px', color: '#888' }}>
            — The Paradise Nursery Team
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
