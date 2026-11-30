import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Carousel, Tabs, Tab, Button, Spinner } from 'react-bootstrap';
import OrderModal from '../components/OrderModal.jsx';
import { api, money } from '../api.js';

export default function Details() {
  const { id } = useParams();                        // the ":id" part of /restaurant/:id
  const [restaurant, setRestaurant] = useState(null);
  const [error, setError] = useState('');
  const [showOrder, setShowOrder] = useState(false);

  useEffect(() => {
    setRestaurant(null);
    api(`/restaurants/${id}`).then(setRestaurant).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container py-5 text-center">😕 {error}. <Link to="/">Go home</Link></div>;
  if (!restaurant) return <div className="container py-5 text-center"><Spinner /></div>;

  const gallery = [restaurant.image, 'images/restaurant-coffee.svg', 'images/restaurant-curry.svg'];

  return (
    <main className="container py-4">
      <Carousel className="rounded-3 overflow-hidden mb-4">
        {gallery.map((src, i) => (
          <Carousel.Item key={src + i}>
            <img src={`/${src}`} className="d-block w-100 banner-img" alt={`${restaurant.name} photo ${i + 1}`} />
          </Carousel.Item>
        ))}
      </Carousel>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <h1 className="h2 fw-bold mb-0">{restaurant.name}</h1>
        <Button variant="danger" size="lg" onClick={() => setShowOrder(true)}>
          <i className="bi bi-bag" /> Place Online Order
        </Button>
      </div>

      <Tabs defaultActiveKey="overview" className="mb-0">
        <Tab eventKey="overview" title="Overview" className="border border-top-0 rounded-bottom p-4">
          <h2 className="h5 fw-bold">About this place</h2>
          <h3 className="h6 fw-bold mt-3">Cuisine</h3><p className="text-secondary">{restaurant.cuisines.join(', ')}</p>
          <h3 className="h6 fw-bold">Average Cost</h3><p className="text-secondary">{money(restaurant.min_price)} for two people (approx.)</p>
          <h3 className="h6 fw-bold">Rating</h3><p className="text-secondary mb-0">{'★'.repeat(Math.round(restaurant.rating))} {restaurant.rating}</p>
        </Tab>
        <Tab eventKey="contact" title="Contact" className="border border-top-0 rounded-bottom p-4">
          <h3 className="h6 fw-bold">Phone Number</h3><p className="text-danger">{restaurant.contact}</p>
          <h3 className="h6 fw-bold">{restaurant.name}</h3><p className="text-secondary mb-0">{restaurant.address}</p>
        </Tab>
      </Tabs>

      <OrderModal restaurant={restaurant} show={showOrder} onHide={() => setShowOrder(false)} />
    </main>
  );
}
