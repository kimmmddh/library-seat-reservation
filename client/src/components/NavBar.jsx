// NavBar.jsx
import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="nav">
      <span className="nav-brand">Reading Room</span>
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/seat" className="nav-link">좌석예약</Link>
    </nav>
  );
}
