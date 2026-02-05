import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

const Home = () => {
  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '90vh' }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1200px', padding: '0 40px', gap: '50px' }}>
        
        {/* Left Side: Biopic & Summary */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} style={{ flex: 1.2 }}>
          <p style={{ color: '#3b82f6', fontWeight: '900', fontSize: '12px', letterSpacing: '3px', marginBottom: '15px' }}>SOFTWARE ENGINEER @ 8FOLD CORP</p>
          <h1 style={{ fontSize: '65px', fontWeight: '900', lineHeight: '1', marginBottom: '25px', color: 'white' }}>
            ENGINEERING <br /> <span style={{ color: '#3b82f6' }}>FUTURE</span> <br /> SOLUTIONS.
          </h1>
          
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '25px', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '30px' }}>
            <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: '1.7', margin: 0 }}>
              I am <b>Kapil Shelke</b>, a results-driven Software Engineer based in <b>Nagpur, Maharashtra</b>. 
              Currently, I'm a Software Developer Intern at <b>8Fold Corp</b> (Nov 2025 - Jan 2026), where I architected high-performance CRM modules using <b>PHP and PostgreSQL</b>. 
              With a <b>8.18 CGPA</b> from G.H. Raisoni College, I specialize in building scalable web ecosystems and AI-driven applications.
            </p>
          </div>

          {/* Direct Contact Info */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '30px', color: '#cbd5e1', fontSize: '13px', fontWeight: '600' }}>
            <span>📍 Nagpur, Maharashtra</span>
            <span>📞 +91 9404280298</span>
            <span>✉️ shelke.kapil224@gmail.com</span>
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '15px 30px', borderRadius: '20px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
              <h3 style={{ fontSize: '28px', color: '#3b82f6', margin: 0 }}>300+</h3>
              <p style={{ fontSize: '9px', color: '#64748b', fontWeight: 'bold', letterSpacing: '1px' }}>GFG CONQUESTS</p>
            </div>
            <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '15px 30px', borderRadius: '20px', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
              <h3 style={{ fontSize: '28px', color: '#a855f7', margin: 0 }}>100+</h3>
              <p style={{ fontSize: '9px', color: '#64748b', fontWeight: 'bold', letterSpacing: '1px' }}>LEETCODE BATTLES</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Biopic Image */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 0.8, textAlign: 'right', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }}></div>
          <img src={profileImg} alt="Kapil Shelke Biopic" style={{ width: '100%', maxWidth: '420px', borderRadius: '40px', position: 'relative', zIndex: 1, border: '1px solid rgba(255,255,255,0.1)' }} />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;