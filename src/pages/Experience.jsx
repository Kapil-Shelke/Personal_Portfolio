import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: "8Fold Corp",
      role: "Software Developer Intern",
      period: "Nov 2025 - Jan 2026",
      desc: "Developed a web-based CRM application using PHP and PostgreSQL to manage customer information and leads. Designed responsive interfaces, implemented role-based access control, and optimized SQL queries for better operational workflow.",
      tech: "PHP, PostgreSQL, HTML, CSS, JavaScript"
    },
    {
      company: "MRSAC, Nagpur",
      role: "Web Developer Intern",
      period: "Jun 2024 - Nov 2024",
      desc: "Practiced frontend development with React.js and React Native. Explored backend workflows using Node.js/Express.js and managed data using MySQL and MongoDB to support web application functionality.",
      tech: "React.js, Node.js, MongoDB, MySQL"
    }
  ];

  return (
    <div className="page-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '45px', fontWeight: '900', fontStyle: 'italic', marginBottom: '50px' }}>WORK EXPERIENCE.</h1>
      {experiences.map((exp, i) => (
        <div key={i} className="custom-card" style={{ marginBottom: '30px', borderLeft: '5px solid #3b82f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h2 style={{ fontSize: '24px', color: '#3b82f6', margin: 0 }}>{exp.company}</h2>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b' }}>{exp.period}</span>
          </div>
          <p style={{ fontWeight: 'bold', margin: '10px 0', color: '#f8fafc' }}>{exp.role}</p>
          <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.6' }}>{exp.desc}</p>
          <p style={{ fontSize: '12px', fontWeight: 'bold', marginTop: '15px', color: '#3b82f6' }}>TECH: {exp.tech}</p>
        </div>
      ))}
    </div>
  );
};

export default Experience;