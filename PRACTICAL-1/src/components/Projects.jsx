export default function Projects() {
  const projects = [
    { id: 1, title: 'POLYCRUZ-UI/UX', description: 'UI/UX Design for Polycruz.' }
  ];

  return (
    <section style={{ padding: '3rem', textAlign: 'center' }}>
      <h2>Projects</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        {projects.map((project) => (
          <div key={project.id} style={{ border: '1px solid #ddd', padding: '1.5rem', borderRadius: '12px', width: '300px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#282c34' }}>{project.title}</h3>
            <p style={{ color: '#555' }}>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
