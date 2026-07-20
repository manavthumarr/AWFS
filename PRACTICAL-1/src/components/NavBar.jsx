export default function NavBar({ activeSection, setActiveSection }) {
  const navStyle = { display: 'flex', gap: '2rem', padding: '1rem', backgroundColor: '#222', color: '#fff', justifyContent: 'center' };
  const getLinkStyle = (section) => ({
    cursor: 'pointer',
    color: activeSection === section ? '#61dafb' : '#ccc',
    textDecoration: activeSection === section ? 'underline' : 'none',
    fontWeight: activeSection === section ? 'bold' : 'normal',
    fontSize: '1.1rem'
  });

  return (
    <nav style={navStyle}>
      <span style={getLinkStyle('about')} onClick={() => setActiveSection('about')}>About</span>
      <span style={getLinkStyle('skills')} onClick={() => setActiveSection('skills')}>Skills</span>
      <span style={getLinkStyle('projects')} onClick={() => setActiveSection('projects')}>Projects</span>
    </nav>
  );
}
