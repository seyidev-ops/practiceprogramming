import { useEffect, useState } from 'react';
import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { api, money } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

// Step 1: choose items from the menu.  Step 2: delivery form.  Then -> payment.
export default function OrderModal({ restaurant, show, onHide }) {
  const { user, token } = useAuth();
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({});                 // { item_id: quantity }
  const [step, setStep] = useState('menu');
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Load the menu every time the modal opens
  useEffect(() => {
    if (!show) return;
    setStep('menu');
    setError('');
    setCustomer((c) => ({ ...c, name: c.name || user?.name || '' }));
    api(`/restaurants/${restaurant.restaurant_id}/menu`).then(setMenu).catch((e) => setError(e.message));
  }, [show, restaurant.restaurant_id, user]);

  const add = (id) => setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
  const remove = (id) => {
    const next = { ...cart, [id]: cart[id] - 1 };
    if (next[id] === 0) delete next[id];
    setCart(next);
  };
  const subtotal = menu.reduce((sum, item) => sum + item.price * (cart[item.item_id] || 0), 0);

  const pay = async (e) => {
    e.preventDefault();
    setValidated(true);
    if (!e.currentTarget.checkValidity()) return;
    setBusy(true);
    setError('');
    try {
      const order = await api('/orders', {
        method: 'POST',
        token,
        body: {
          restaurant_id: restaurant.restaurant_id,
          items: Object.entries(cart).map(([item_id, quantity]) => ({ item_id: Number(item_id), quantity })),
          customer,
        },
      });
      const { url } = await api('/payments/checkout', { method: 'POST', body: { orderId: order._id } });
      window.location.href = url;          // go to Stripe (or the demo payment page)
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered scrollable>
      <Modal.Header closeButton><Modal.Title>{step === 'menu' ? restaurant.name : 'Delivery details'}</Modal.Title></Modal.Header>
      {step === 'menu' ? (
        <>
          <Modal.Body>
            {menu.map((item) => (
              <div key={item.item_id} className="menu-item d-flex justify-content-between align-items-center py-3">
                <div>
                  <div className="fw-semibold">{item.veg ? '🟢' : '🔴'} {item.name}</div>
                  <div className="small text-secondary">{item.description}</div>
                  <div className="small">{money(item.price)}</div>
                </div>
                {cart[item.item_id] ? (
                  <div className="btn-group btn-group-sm">
                    <Button variant="outline-danger" onClick={() => remove(item.item_id)} aria-label={`Remove ${item.name}`}>−</Button>
                    <span className="btn btn-outline-danger disabled qty">{cart[item.item_id]}</span>
                    <Button variant="outline-danger" onClick={() => add(item.item_id)} aria-label={`Add ${item.name}`}>+</Button>
                  </div>
                ) : (
                  <Button size="sm" variant="outline-danger" onClick={() => add(item.item_id)}>Add</Button>
                )}
              </div>
            ))}
            {error && <Alert variant="danger">{error}</Alert>}
          </Modal.Body>
          <Modal.Footer className="justify-content-between">
            <strong>Subtotal: {money(subtotal)}</strong>
            <Button variant="danger" disabled={!subtotal} onClick={() => setStep('form')}>Pay Now</Button>
          </Modal.Footer>
        </>
      ) : (
        <Form noValidate validated={validated} onSubmit={pay}>
          <Modal.Body>
            <Form.Group className="mb-3" controlId="cName">
              <Form.Label>Name</Form.Label>
              <Form.Control required minLength={2} value={customer.name}
                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
              <Form.Control.Feedback type="invalid">Please enter your name.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="cPhone">
              <Form.Label>Mobile number</Form.Label>
              <Form.Control required pattern="[0-9]{10,13}" placeholder="10 to 13 digits" value={customer.phone}
                            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} />
              <Form.Control.Feedback type="invalid">Phone number must be 10 to 13 digits.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="cAddress">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" rows={2} required minLength={8} value={customer.address}
                            onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
              <Form.Control.Feedback type="invalid">Please enter your full address.</Form.Control.Feedback>
            </Form.Group>
            {error && <Alert variant="danger" className="mb-0">{error}</Alert>}
          </Modal.Body>
          <Modal.Footer className="justify-content-between">
            <Button variant="link" onClick={() => setStep('menu')}>← Back to menu</Button>
            <Button type="submit" variant="danger" disabled={busy}>
              {busy ? <Spinner size="sm" /> : `Proceed to pay ${money(subtotal)}`}
            </Button>
          </Modal.Footer>
        </Form>
      )}
    </Modal>
  );
}
