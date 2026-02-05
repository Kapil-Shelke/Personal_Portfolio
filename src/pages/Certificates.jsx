import React from 'react';

const Certificates = () => {
  // BHAI YAHAN APNE REAL CERTIFICATES DAALO
  const myCertificates = [
    { 
      name: "JavaScript Course Completion Certificate", // Yahan certificate ka naam likho
      vendor: "GeeksforGeeks",   // Kisne diya wo likho
      link: "https://drive.google.com/file/d/1mEwuPp2FI-iVaURW3QiSxfJ1ITErm-Jd/view?usp=drivesdk" // Apna Google Drive link paste karo
    },
    { 
      name: "Internship Certificate", 
      vendor: "MRSAC", 
      link: "https://drive.google.com/file/d/1aKqWyKePKzvLmFpOEwh8_b8RFJcysQCF/view?usp=drivesdk" 
    },
    { 
      name: "Introduction to Frontend Developement Certificate", 
      vendor: "Simpli Learn", 
      link: "https://www.linkedin.com/posts/kapil-shelke-942396284_certificate-activity-7217477341818585088-yCtS?utm_source=share&utm_medium=member_android&rcm=ACoAAEUcqsIBc7i3TrvuOeTUw9yeQn9e38WBa5Y" 
    },
    { 
      name: "SQL Certificate", 
      vendor: "MRSAC", 
      link: "https://www.linkedin.com/posts/kapil-shelke-942396284_certificate-activity-7217843481606553600-fHmN?utm_source=share&utm_medium=member_android&rcm=ACoAAEUcqsIBc7i3TrvuOeTUw9yeQn9e38WBa5Y" 
    },
    { 
      name: "Career Essentials in Software Development Certificate", 
      vendor: "Microsoft and LinkedIn", 
      link: "https://www.linkedin.com/posts/kapil-shelke-942396284_career-essentials-in-software-development-activity-7371209363375427584-MzNH?utm_source=share&utm_medium=member_android&rcm=ACoAAEUcqsIBc7i3TrvuOeTUw9yeQn9e38WBa5Y" 
    },

    // Naya certificate add karne ke liye bas niche wala block copy-paste kar do
  ];

  return (
    <div className="page-container" style={{ padding: '0 40px' }}>
      <h1 style={{ fontSize: '45px', fontWeight: '900', fontStyle: 'italic', marginBottom: '50px' }}>MY CERTIFICATIONS.</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {myCertificates.map((cert, i) => (
          <div key={i} className="custom-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>{cert.name}</h3>
              <p style={{ color: '#64748b', fontSize: '12px' }}>{cert.vendor}</p>
            </div>
            <a href={cert.link} target="_blank" rel="noreferrer" style={{ background: '#3b82f6', color: 'white', padding: '10px 15px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold', textDecoration: 'none' }}>VIEW</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificates;