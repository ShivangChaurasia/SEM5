import React from 'react';

const linkStyle = {
  color: '#fff',
  marginLeft: '1rem',
  textDecoration: 'none',
};

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.6rem 1rem', background: '#1f2937', color: '#fff' }}>
      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>My Vite App</div>
      <div>
        <a href="#" style={linkStyle}>Home</a>
        <a href="#" style={linkStyle}>About</a>
        <a href="#" style={linkStyle}>Contact</a>
      </div>
    </nav>
  );
}

