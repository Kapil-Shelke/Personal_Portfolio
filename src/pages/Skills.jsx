import React from 'react';

const Skills = () => {
  const skills = [
    { cat: "Languages", items: ["C++", "Java", "Python", "JavaScript", "PHP"] },
    { cat: "Frontend/Backend", items: ["React.js", "Node.js", "HTML", "CSS", "Tailwind"] },
    { cat: "Databases", items: ["PostgreSQL", "MySQL"] },
    { cat: "AI & ML", items: ["OpenCV", "Computer Vision", "Machine Learning"] }
  ];

  return (
    <div style={{ paddingTop: '120px', px: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '40px', fontWeight: '900', italic: 'true', marginBottom: '50px' }}>TECHNICAL SKILLS.</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {skills.map((s, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '30px', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 style={{ color: '#3b82f6', fontSize: '12px', fontWeight: '900', marginBottom: '20px' }}>{s.cat}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {s.items.map((item, j) => (
                <span key={j} style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 15px', borderRadius: '50px', fontSize: '13px' }}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Skills;