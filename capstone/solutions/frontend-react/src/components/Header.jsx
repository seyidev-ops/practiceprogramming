import { Link } from 'react-router-dom';
import AuthButtons from './AuthButtons.jsx';

// The red bar shown on every page except Home.
export default function Header() {
  return (
    <nav className="navbar navbar-dark bg-brand">
      <div className="container">
        <Link className="navbar-brand" to="/"><span className="logo logo-sm">e!</span></Link>
        <AuthButtons />
      </div>
    </nav>
  );
}
