import React from 'react';

const Home = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333', background: 'linear-gradient(to bottom, #f0f4f8, #ffffff)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '100px 20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h1 style={{ fontSize: '3rem', margin: '0' }}>Anurag Tiwari</h1>
        <p style={{ fontSize: '1.5rem', margin: '10px 0' }}>Full Stack Engineer</p>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '20px auto' }}>
          With 4 years and 9 months of experience in building scalable web applications.
        </p>
      </section>

      {/* About Section */}
      <section style={{ padding: '50px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#667eea' }}>About Me</h2>
        <p style={{ lineHeight: '1.6', textAlign: 'justify' }}>
          Frontend-focused Full Stack Developer with 4.7+ years of experience building scalable enterprise web applications using React.js, TypeScript, and Django REST Framework. Strong expertise in developing reusable UI components, integrating REST APIs, optimizing application performance, and delivering high-quality frontend solutions in Agile product environments. Experienced in microfrontend architecture, responsive design, and cross-functional collaboration across large-scale enterprise platforms.
        </p>
      </section>

      {/* Skills Section */}
      <section style={{ padding: '50px 20px', backgroundColor: '#f9f9f9' }}>
        <h2 style={{ textAlign: 'center', color: '#667eea' }}>Key Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>Frontend</h3>
            <p>React.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Material UI, D3.js, Chart.js, Responsive Web Design, Micro frontend Architecture</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>State Management</h3>
            <p>Context API, Redux</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>Backend</h3>
            <p>Django Rest Framework, Fast API, PostgreSQL</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>Testing</h3>
            <p>Playwright</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>Authentication/Security</h3>
            <p>JWT</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>Tools</h3>
            <p>Version Control (Git), Web Application Architecture, Performance Optimization, Code Review, Agile Development</p>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: '1 1 300px' }}>
            <h3>AI / Emerging Tech</h3>
            <p>AI-assisted development using Cursor, Claude, and Codex, experience building chatbot using OpenAI Response API, prompt-based coding, debugging, and LLM integration, familiarity with agent-based workflows</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;