import { useState } from 'react';
import Header from './components/Header';
import NavBar from './components/NavBar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('about');
  
  const mySkills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Vite'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
      <Header name="MANAV THUMAR" themeColor="#282c34" />
      <NavBar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main style={{ flex: 1, backgroundColor: '#fff', color: '#000' }}>
        {activeSection === 'about' && <About />}
        {activeSection === 'skills' && <Skills skillList={mySkills} />}
        {activeSection === 'projects' && <Projects />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
