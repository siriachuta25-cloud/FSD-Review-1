import React from 'react';

const Dubai = () => {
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
  background-image: url('/public/book51.png'); /* Adjust path accordingly */
  background-size: cover;
  background-position: center;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.6;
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
        <header>
          <h1>Dubai Escape</h1>
        </header>

        <div className="container">
          <section className="section">
            <h2>Welcome to Dubai</h2>
            <p>
              Discover the wonders of Dubai — a city that combines modern luxury with rich tradition. From towering skyscrapers to world-class shopping and thrilling desert adventures, Dubai offers something for everyone. Explore its iconic landmarks like the Burj Khalifa, the Palm Jumeirah, and the Dubai Mall.
            </p>
          </section>

          <section className="section">
            <h2>Book Your Dubai Trip</h2>
            <div className="booking-links">
              <a href="/components/FlightTicketBooking">Book a Flight</a>
            </div>
          </section>

          <section className="section">
            <h2>Gallery</h2>
            <div className="gallery">
              <img src="/public/book52.jpg" alt="Dubai Marina" height="300" />
              <img src="/public/book53.jpg" alt="Dubai Desert Safari" height="300" />
              <img src="/public/book54.jpg" alt="Dubai Mall" height="300" />
            </div>
          </section>

          <section className="section">
            <h2>Travel Tips</h2>
            <p>Here are some tips to make the most of your trip to Dubai:</p>
            <ul>
              <li>Dress modestly when visiting religious or traditional places.</li>
              <li>Stay hydrated, especially during summer months when temperatures soar.</li>
              <li>Take advantage of Dubai's excellent public transport system.</li>
              <li>Make sure to visit the Dubai Fountain and the Dubai Aquarium!</li>
            </ul>
          </section>

          <section className="section">
            <h2>Best Time to Visit</h2>
            <p>
              The best time to visit Dubai is between November and April, when the weather is cool and comfortable for outdoor activities.
            </p>
          </section>
        </div>
<section className="section">
            <div className="booking-links">
              <a href="/components/Home">Back</a>
            </div>
          </section>
        <footer className="footer"></footer>
        <footer>
          Made with 🏙️ in Dubai &copy; 2025 |{' '}
          <a href="https://www.visitdubai.com/en">Official Dubai Tourism Site</a>
        </footer>
      </div>
    </>
  );
};

export default Dubai;
