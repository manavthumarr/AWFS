export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#222', color: '#ccc', textAlign: 'center', padding: '2rem', marginTop: 'auto' }}>
      <p>Contact me at: student@example.com</p>
      <p>&copy; {new Date().getFullYear()} Student Portfolio. All rights reserved.</p>
    </footer>
  );
}
