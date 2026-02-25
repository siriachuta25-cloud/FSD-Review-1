import React from 'react';
import ReactDOM from 'react-dom/client'; // React 18
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // React Router v6
import './index.css'; // Global CSS file

import Home from './components/Home'; // Home component
import Maldives from './components/Maldives'; // Maldives component
import NewYork from './components/Newyork'; // ✅ NewYork component
import Paris from './components/Paris';
import Registration from './components/Registration';
import TrainTicketBooking from './components/TrainTicketBooking';
import FlightTicketBooking from './components/FlightTicketBooking';
import FAQ from './components/FAQ';
import Dubai from './components/Dubai';
import Buses from './components/Buses';
import Confirmation from './components/Confirmation';
import BookingSuccess from './components/BookingSuccess';
import BaliGateway from './components/BaliGateway';
import ArakuValley from './components/ArakuValley';
import Agra from './components/Agra';
import About from './components/About';
import Login from './components/login';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home route */}
        <Route path="/components/Home" element={<Home />} /> {/* ✅ Added for redirect from Login */}

        <Route path="/components/maldives" element={<Maldives />} />
        <Route path="/components/newyork" element={<NewYork />} />
        <Route path="/components/paris" element={<Paris />} />
        <Route path="/components/registration" element={<Registration />} />
        <Route path="/components/trainticketbooking" element={<TrainTicketBooking />} />
        <Route path="/components/FlightTicketBooking" element={<FlightTicketBooking />} />
        <Route path="/components/faq" element={<FAQ />} />
        <Route path="/components/Dubai" element={<Dubai />} />
        <Route path="/components/Buses" element={<Buses />} />
        <Route path="/components/Confirmation" element={<Confirmation />} />
        <Route path="/components/BookingSuccess" element={<BookingSuccess />} />
        <Route path="/components/BaliGateway" element={<BaliGateway />} />
        <Route path="/components/ArakuValley" element={<ArakuValley />} />
        <Route path="/components/Agra" element={<Agra />} />
        <Route path="/components/About" element={<About />} />
        <Route path="/components/login" element={<Login />} />
        {/* Add other routes here as necessary */}
      </Routes>
    </Router>
  );
};

// Render the app to the DOM (React 18 requires createRoot)
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);