export default function Skills({ skillList }) {
  return (
    <section style={{ padding: '3rem', textAlign: 'center', backgroundColor: '#f9f9f9', color: '#333' }}>
      <h2>My Skills</h2>
      <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
        {skillList.map((s) => (
          <li key={s} style={{ padding: '0.8rem 1.5rem', backgroundColor: '#61dafb', color: '#222', borderRadius: '8px', fontWeight: 'bold' }}>
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
