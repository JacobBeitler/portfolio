// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { css } from '@emotion/react';

// Sample portfolio data
const PROJECT_DATA = [
  { id: 1, title: "E-Commerce App", category: "Fullstack", desc: "Built with React and Node.js" },
  { id: 2, title: "Dashboard UI", category: "Frontend", desc: "High-performance data visualization" },
  { id: 3, title: "Crypto Tracker", category: "Mobile", desc: "React Native tracking application" },
];

export default function Home() {
  // 1. Reactive State for filtering projects
  const [filter, setFilter] = useState('All');
  
  // 2. Reactive State for a contact form
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  // 3. Reactive State for a typed subtitle effect
  const [text, setText] = useState('');
  const fullText = "Full-Stack Developer & UI Designer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 75);
    return () => clearInterval(interval);
  }, []);

  // Handle form reactive updates
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for reaching out, ${formData.name}! (State saved)`);
    setFormData({ name: '', email: '', message: '' }); // reset
  };

  // Filter projects reactively based on state
  const filteredProjects = filter === 'All' 
    ? PROJECT_DATA 
    : PROJECT_DATA.filter(p => p.category === filter);

  return (
    <div css={containerStyle}>
      {/* Hero Section */}
      <header css={heroStyle}>
        <h1>Hi, I'm a Creator</h1>
        <p css={typingStyle}>{text}<span css={blinkStyle}>|</span></p>
      </header>

      {/* Dynamic Projects Section */}
      <section css={sectionStyle}>
        <h2>My Work</h2>
        <div css={filterContainer}>
          {['All', 'Frontend', 'Fullstack', 'Mobile'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              css={buttonStyle(filter === cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div css={gridStyle}>
          {filteredProjects.map(project => (
            <div key={project.id} css={cardStyle}>
              <h3>{project.title}</h3>
              <span css={tagStyle}>{project.category}</span>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reactive Contact Form Section */}
      <section css={sectionStyle}>
        <h2>Get In Touch</h2>
        <form onSubmit={handleSubmit} css={formStyle}>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleInputChange} 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleInputChange} 
            required 
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            rows="4" 
            value={formData.message} 
            onChange={handleInputChange} 
            required 
          />
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

// --- Emotion CSS Styles ---
const containerStyle = css`
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const heroStyle = css`
  text-align: center;
  padding: 60px 0;
  h1 { font-size: 3rem; margin-bottom: 10px; }
`;

const typingStyle = css`
  font-size: 1.5rem;
  color: #00bcd4;
  font-weight: 500;
`;

const blinkStyle = css`
  animation: blink 1s infinite;
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
`;

const sectionStyle = css`
  margin-top: 60px;
  h2 { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 30px; }
`;

const filterContainer = css`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const buttonStyle = (isActive) => css`
  background: ${isActive ? '#00bcd4' : '#222'};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: #00acc1; }
`;

const gridStyle = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;

const cardStyle = css`
  background: #111;
  border: 1px solid #222;
  padding: 20px;
  border-radius: 8px;
`;

const tagStyle = css`
  background: #333;
  font-size: 0.8rem;
  padding: 3px 8px;
  border-radius: 12px;
`;

const formStyle = css`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 500px;
  input, textarea {
    background: #111;
    border: 1px solid #333;
    color: white;
    padding: 12px;
    border-radius: 6px;
    font-family: inherit;
  }
  button {
    background: #00bcd4;
    color: black;
    font-weight: 600;
    border: none;
    padding: 12px;
    border-radius: 6px;
    cursor: pointer;
  }
`;
