import React from "react";

const BaliGetaway = () => {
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
          background-image: url('/public/book18.jpg');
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
          <h1>Bali Getaway</h1>
        </header>

        <div className="container">
          <section className="section">
            <h2>Welcome to Bali</h2>
            <p>
              Discover the enchanting island of Bali, where lush rice terraces, serene temples,
              and crystal-clear beaches await. Whether you're seeking adventure, relaxation,
              or cultural experiences — Bali is a tropical paradise for every traveler.
            </p>
          </section>

          <section className="section">
            <h2>Book Your Trip to Bali</h2>
            <div className="booking-links">
            
              <a href="/components/FlightTicketBooking">Book a Flight</a>
            </div>
          </section>

          <section className="section">
            <h2>Gallery</h2>
            <div className="gallery">
              <img src="/public/book53.jpg" alt="Bali Beach Sunset" height="300" />
              <img src="/public/book54.jpg" alt="Bali Temple and Water" height="300" />
              <img src="/public/book55.jpg" alt="Tegallalang Rice Terraces"  height="300" />
              <img src="/public/book56.jpg" alt="Bali Night view" height="300"/>
            </div>
          </section>

          <section className="section">
            <h2>Travel Tips</h2>
            <p>Make your Bali trip stress-free with these travel tips:</p>
            <ul>
              <li>Carry cash — many local spots don't accept cards.</li>
              <li>Dress modestly when visiting temples.</li>
              <li>Rent a scooter for the best way to explore the island.</li>
              <li>Stay hydrated and protect against the tropical sun.</li>
            </ul>
          </section>

          <section>
            <h2>Best Time to Visit</h2>
            <p>
              The ideal time to visit Bali is during the dry season from April to October.
              Expect warm weather, sunny days, and perfect beach conditions.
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
          Made with 🌴 in Bali &copy; 2025 |{' '}
          <a href="https://www.balitourismboard.org">Official Book Your Ticket</a>
        </footer>
      </div>
    </>
  );
};

export default BaliGetaway;