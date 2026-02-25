import React from 'react';
import { Link } from 'react-router-dom'; // Add this to enable routing

const Paris = () => {
  return (
    <>
     <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Roboto', sans-serif;
          background-color: #f9f9f9;
          color: #333;
        }

        header {
          position: relative;
          height: 80vh;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: white;
        }

        header::before {
          content: "";
          background-image: url('/public/book43.jpg'); 
          background-size: cover;
          background-position: center;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.85;
          z-index: 1;
        }

        header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 4.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          z-index: 2;
          text-shadow: 0 3px 10px rgba(0, 0, 0, 0.7);
        }

        nav {
          position: absolute;
          top: 20px;
          right: 20px;
          display: flex;
          justify-content: flex-end;
        }

        nav a {
          text-decoration: none;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
          text-transform: uppercase;
          margin-left: 20px;
          position: relative;
          transition: color 0.3s ease;
        }

        nav a:hover {
          color: #ff6347;
        }

        nav a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #ff6347;
          transition: width 0.3s ease;
        }

        nav a:hover::after {
          width: 100%;
        }

        .container {
          max-width: 2000px;
          margin: 5rem auto;
          padding: 0 2rem;
        }

        .section {
          margin-bottom: 3rem;
        }

        .section h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: #333;
        }

        .section p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #555;
        }

        .gallery {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .gallery img {
          width: 100%;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .gallery img:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
        }

        footer {
          text-align: center;
          padding: 2rem;
          background-color: #f0f0f0;
          font-size: 1rem;
          color: #777;
          border-top: 1px solid #e0e0e0;
        }

        footer a {
          color: #333;
          text-decoration: none;
        }

        footer a:hover {
          color: #ff6347;
        }

        .booking-links {
          display: flex;
          justify-content: space-between;
          margin-top: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .booking-links a {
          display: block;
          background-color: #007bff;
          color: white;
          font-weight: bold;
          padding: 1rem 2rem;
          border-radius: 5px;
          text-decoration: none;
          text-align: center;
          width: 23%;
          transition: background-color 0.3s ease;
        }

        .booking-links a:hover {
          background-color: #0056b3;
        }

        ul {
          padding-left: 1.5rem;
          color: #555;
        }

        .booking-form input, .booking-form select, .booking-form button {
          width: 100%;
          padding: 12px;
          margin-bottom: 1rem;
          font-size: 1.1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }

        .booking-form button {
          background-color: #ff6347;
          color: white;
          font-size: 1.2rem;
          cursor: pointer;
        }

        .booking-form button:hover {
          background-color: #e5533f;
        }
      `}</style>

      <div>
        <header className="paris-header">
          <h1>Paris Escape</h1>
          <nav>
            <a href="/components/Home">Back</a>
            <a href="/components/FlightTicketBooking">Book a Flight</a>
          </nav>
        </header>

        <div className="container">
          <section className="section">
            <h2>Bienvenue à Paris</h2>
            <p>
              Take a stroll along the Seine, sip coffee at a quiet Montmartre café, or gaze at the Eiffel Tower as the sun sets. This page brings the soul of Paris to life — elegant, artistic, and timeless.
            </p>
          </section>

          <section className="section">
            <h2>Book Your Trip to Paris</h2>
            <div className="booking-links">
              <a href="/components/FlightTicketBooking">Book a Flight</a>
            </div>
          </section>

          <section className="section">
            <h2>Gallery</h2>
            <div className="gallery">
              <img src="/public/book34.jpg" alt="Eiffel Tower" height="300"/>
              <img src="/public/book35.jpg" alt="Paris Café" height="300"/>
              <img src="/public/book36.jpg" alt="Notre-Dame Cathedral" height="300"/>
              <img src="/public/book37.jpg" alt="Montmartre streets" height="300"/>
            </div>
          </section>

          <section className="section">
            <h2>Travel Tips</h2>
            <p>Here are some essential travel tips to make the most out of your trip to Paris:</p>
            <ul>
              <li>Learn a few basic French phrases — it will go a long way!</li>
              <li>Make sure to carry a portable charger when you’re sightseeing.</li>
              <li>Don’t forget to check out the local patisseries for amazing pastries.</li>
              <li>Use the metro to get around efficiently, it’s easy and affordable.</li>
            </ul>
          </section>

          <section className="section">
            <h2>Best Time to Visit</h2>
            <p>
              Paris is beautiful year-round, but the best times to visit are during spring (April to June) and fall (September to November) when the weather is mild and the crowds are manageable.
            </p>
          </section>
        </div>
<section className="section">
            <div className="booking-links">
              <a href="/components/Home">Back</a>
            </div>
          </section>
        <footer className="footer">
          Made with ❤️ in Paris &copy; 2025 | <a href="https://www.paris.fr">Book Your Ticket</a>
        </footer>
      </div>
    </>
  );
};

export default Paris;

