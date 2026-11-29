import { useState } from 'react';
import Wallpaper from '../components/Wallpaper.jsx';
import QuickSearches from '../components/QuickSearches.jsx';

export default function Home() {
  // The chosen city lives here (the PARENT) so both children can use it:
  // Wallpaper changes it, QuickSearches reads it. This is "lifting state up".
  const [location, setLocation] = useState(sessionStorage.getItem('fh_location') || '');

  const changeLocation = (value) => {
    setLocation(value);
    sessionStorage.setItem('fh_location', value);
  };

  return (
    <>
      <Wallpaper location={location} onLocationChange={changeLocation} />
      <QuickSearches location={location} />
      <footer className="text-center text-secondary py-4">&copy; 2026 FoodieHub &middot; A practice project</footer>
    </>
  );
}
