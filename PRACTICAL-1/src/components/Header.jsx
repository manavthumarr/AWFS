export default function Header({ name, themeColor }) {
  return (
    <header style={{ backgroundColor: themeColor || '#333', color: '#fff', padding: '2rem', textAlign: 'center' }}>
      <h1>{name}</h1>
    </header>
  );
}
