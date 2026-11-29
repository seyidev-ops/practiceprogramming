import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Home from './pages/Home.jsx';
import Filter from './pages/Filter.jsx';
import Details from './pages/Details.jsx';
import PaymentResult from './pages/PaymentResult.jsx';
import NotFound from './pages/NotFound.jsx';

// Each <Route> says: "when the URL looks like THIS, show THAT page".
export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filter" element={<><Header /><Filter /></>} />
        <Route path="/restaurant/:id" element={<><Header /><Details /></>} />
        <Route path="/payment/result" element={<><Header /><PaymentResult /></>} />
        <Route path="*" element={<><Header /><NotFound /></>} />
      </Routes>
    </ErrorBoundary>
  );
}
