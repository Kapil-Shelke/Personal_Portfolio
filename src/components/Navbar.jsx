import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ 
      width: '100%', position: 'fixed', top: 0, zIndex: 1000, 
      backgroundColor: 'rgba(7, 10, 25, 0.9)', 
      backdropFilter: 'blur(15px)', 
      borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
      padding: '20px 40px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'white', fontSize: '24px', fontWeight: '900', fontStyle: 'italic' }}>
          KAPIL<span style={{ color: '#3b82f6' }}>SHELKE.</span>
        </Link>
        <div style={{ display: 'flex', gap: '25px' }}>
          {['HOME', 'EXPERIENCE', 'PROJECTS', 'SKILLS', 'CERTIFICATES', 'RESUME', 'CONTACT'].map((item) => (
            <Link key={item} to={item === 'HOME' ? '/' : `/${item.toLowerCase()}`} style={{ textDecoration: 'none', color: '#94a3b8', fontSize: '11px', fontWeight: '800', letterSpacing: '1px' }}>
              {item}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;