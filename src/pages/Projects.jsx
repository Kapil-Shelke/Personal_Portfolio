import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    { id: 1, title: "Virtual Assistant", tech: "Python/AI", desc: "Voice-activated AI assistant capable of system automation and speech recognition.", link: "#" },
    { id: 2, title: "AI Mock Interview", tech: "ML/CV", desc: "Interactive portal analyzing facial expressions for interview feedback.", link: "#" },
    { id: 3, title: "CRM Ecosystem", tech: "PHP/PostgreSQL", desc: "Comprehensive management system for business leads and interactions.", link: "#" },
    { id: 4, title: "Number Plate Detection", tech: "OpenCV", desc: "Real-time vehicle identification using advanced computer vision.", link: "#" },
    { id: 5, title: "Online Coding Assessment", tech: "MERN Stack", desc: "Full-stack technical testing platform with integrated compiler.", link: "#" },
    { id: 6, title: "Memory Matching Game", tech: "JavaScript", desc: "Logic-based game focused on enhancing visual memory skills.", link: "#" }
  ];

  return (
    <div className="page-container px-10">
      <h1 style={{ fontSize: '50px', fontWeight: '900', fontStyle: 'italic', marginBottom: '50px' }}>PROJECTS<span style={{ color: '#3b82f6' }}>.</span></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
        {projects.map((p, i) => (
          <motion.div 
            key={p.id}
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
            style={{ 
              background: 'rgba(255,255,255,0.02)', 
              border: '1px solid rgba(255,255,255,0.08)', 
              borderRadius: '35px', 
              padding: '40px',
              transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
          >
            <span style={{ color: '#3b82f6', fontSize: '10px', fontWeight: '900', letterSpacing: '2px' }}>{p.tech}</span>
            <h3 style={{ fontSize: '26px', margin: '15px 0', fontWeight: '800' }}>{p.title}</h3>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6', marginBottom: '25px' }}>{p.desc}</p>
            <a href={p.link} target="_blank" rel="noreferrer" style={{ color: 'white', fontWeight: 'bold', fontSize: '12px', textDecoration: 'none', borderBottom: '2px solid #3b82f6', paddingBottom: '5px' }}>
              VIEW PROJECT →
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;