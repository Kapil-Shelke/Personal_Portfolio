import React from 'react';

const Footer = () => {
  const linkStyle = { color: '#94a3b8', textDecoration: 'none', fontSize: '11px', fontWeight: '800' };

  return (
    <footer style={{ backgroundColor: '#020617', borderTop: '1px solid rgba(59, 130, 246, 0.1)', padding: '30px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Left Side */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '20px', fontWeight: '900', color: 'white' }}>KAPIL<span style={{ color: '#3b82f6' }}>SHELKE.</span></div>
          <p style={{ fontSize: '9px', color: '#475569', marginTop: '5px' }}>SOFTWARE ENGINEER & WEB ARCHITECT</p>
        </div>

        {/* Center Side */}
        <div style={{ flex: 1, textAlign: 'center', color: '#475569', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
          © 2026 Crafted with Passion by Kapil.
        </div>

        {/* Right Side */}
        <div style={{ flex: 1, display: 'flex', gap: '20px', justifyContent: 'flex-end' }}>
          <a href="https://github.com/Kapilshelke" target="_blank" rel="noreferrer" style={linkStyle}>GITHUB</a>
          <a href="https://linkedin.com/in/kapilshelke" target="_blank" rel="noreferrer" style={linkStyle}>LINKEDIN</a>
          <a href="https://leetcode.com/u/Kapil_Shelke/" target="_blank" rel="noreferrer" style={linkStyle}>LEETCODE</a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;