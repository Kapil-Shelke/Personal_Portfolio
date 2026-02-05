import React from 'react';

const Resume = () => {
  // YAHAN APNA GOOGLE DRIVE LINK PASTE KARO
  const myResumeLink = "https://drive.google.com/file/d/13LeEyr5BrkOpstGHqbcFqeDrvs422ZXp/view?usp=drivesdk";

  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '50px', fontWeight: '900', fontStyle: 'italic', marginBottom: '15px' }}>RESUME CENTER.</h1>
      <p style={{ color: '#64748b', marginBottom: '60px' }}>Click below to open my professional resume in a new tab.</p>
      
      <div style={{ 
        background: 'rgba(255,255,255,0.02)', 
        maxWidth: '500px', 
        margin: '0 auto', 
        padding: '50px', 
        borderRadius: '40px', 
        border: '1px solid rgba(255,255,255,0.05)' 
      }}>
        <div style={{ background: '#3b82f6', width: '60px', height: '60px', borderRadius: '20px', margin: '0 auto 25px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '24px' }}>📄</span>
        </div>
        <h2 style={{ fontSize: '22px', marginBottom: '30px' }}>Kapil_Shelke_CV.pdf</h2>
        <a 
          href={myResumeLink} 
          target="_blank" 
          rel="noreferrer" 
          style={{ background: '#3b82f6', color: 'white', padding: '15px 45px', borderRadius: '15px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block', transition: '0.3s' }}
        >
          VIEW RESUME
        </a>
      </div>
    </div>
  );
};

export default Resume;