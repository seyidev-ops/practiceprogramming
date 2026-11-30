import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container py-5 text-center">
      <div className="display-1 fw-bold text-danger">404</div>
      <p className="lead">Oops! This page does not exist.</p>
      <Link to="/" className="btn btn-danger">Back to home</Link>
    </main>
  );
}
