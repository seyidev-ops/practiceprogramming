import { useState } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';

// Shows "Log in / Sign up" buttons, or "Hi, Ada / Log out" when logged in.
export default function AuthButtons() {
  const { user, logout } = useAuth();
  const [mode, setMode] = useState(null);           // null | 'login' | 'signup'

  if (user) {
    return (
      <div className="d-flex align-items-center gap-2">
        <span className="text-white">Hi, {user.name.split(' ')[0]} 👋</span>
        <Button variant="outline-light" onClick={logout}>Log out</Button>
      </div>
    );
  }
  return (
    <div className="d-flex gap-2">
      <Button variant="link" className="text-white text-decoration-none" onClick={() => setMode('login')}>Log in</Button>
      <Button variant="outline-light" onClick={() => setMode('signup')}>Sign up</Button>
      <AuthModal mode={mode} onClose={() => setMode(null)} onSwitch={setMode} />
    </div>
  );
}

function AuthModal({ mode, onClose, onSwitch }) {
  const { login, signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isSignup = mode === 'signup';

  // One change handler for every input: uses the input's "name" attribute
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isSignup) await signup(form.name, form.email, form.password);
      else await login(form.email, form.password);
      setForm({ name: '', email: '', password: '' });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal show={Boolean(mode)} onHide={onClose} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton><Modal.Title>{isSignup ? 'Create an account' : 'Log in'}</Modal.Title></Modal.Header>
        <Modal.Body>
          {isSignup && (
            <Form.Group className="mb-3" controlId="authName">
              <Form.Label>Full name</Form.Label>
              <Form.Control name="name" value={form.name} onChange={handleChange} required minLength={2} />
            </Form.Group>
          )}
          <Form.Group className="mb-3" controlId="authEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="authPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} />
          </Form.Group>
          {error && <Alert variant="danger" className="small mb-0">{error}</Alert>}
        </Modal.Body>
        <Modal.Footer className="flex-column align-items-stretch">
          <Button type="submit" variant="danger" disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}</Button>
          <Button variant="link" size="sm" onClick={() => onSwitch(isSignup ? 'login' : 'signup')}>
            {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
