import React from 'react';

const About = () => {
  return (
    <div>
      <style>
        {`
          body {
            font-family: 'Segoe UI', sans-serif;
            background-color: #f4f8fb;
            color: #333;
          }

          /* Hero Section */
          .hero {
            background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/public/book2.jpg') center no-repeat;
            height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            text-align: center;
            background-size: 2000px auto;
            background-position: center;
          }

          .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7);
          }

          /* About Text */
          .about-text {
            padding: 4rem 1rem;
            text-align: center;
            max-width: 1200px;
            margin: 0 auto;
          }

          .about-text h2 {
            color: #007bff;
            margin-bottom: 1rem;
          }

          .about-text p {
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 1.2rem;
          }

          /* Services Section */
          .services-section {
            background-color: #fff;
            padding: 4rem 1rem;
            max-width: 3000px;
            margin: 0 auto;
          }

          .service-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
          }

          .service-icon {
            font-size: 3rem;
            color: #007bff;
            margin-bottom: 1rem;
          }

          /* Team Section */
          .team-section {
            background-color: #f9f9f9;
            padding: 4rem 1rem;
          }

          .team-box {
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            height: 100%;
          }

          .team-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
          }

          .team-img {
            width: 130px;
            height: 130px;
            object-fit: cover;
            border-radius: 50%;
            border: 3px solid #007bff;
          }

          /* Footer */
          footer {
            background-color: #007bff;
            color: white;
            padding: 1rem 0;
            margin-top: 4rem;
            text-align: center;
          }
        `}
      </style>

      {/* Hero Section */}
      <div className="hero">
        <h1>Discover the World with Book Your Ticket</h1>
      </div>

      {/* About Us */}
      <div className="container about-text">
        <h2>About Us</h2>
        <p>
          Welcome to <strong>Book Your Ticket</strong>—your one-stop solution for all your travel needs. Whether you’re booking a luxurious hotel, an affordable flight, a comfortable bus, a scenic train journey, or even car rentals for that road trip adventure, we’ve got you covered.
        </p>
        <p>
          With years of expertise and a passion for adventure, our mission is to make travel effortless, enjoyable, and memorable for every traveler. We aim to provide the best deals and services tailored to your needs while ensuring a seamless booking experience.
        </p>
        <p>
          At GlobeTrek Travel, we believe that exploring the world enriches your life, and our dedicated team is here to support you every step of the way.
        </p>
      </div>

      {/* Services Section */}
      <div className="container services-section">
        <h2 className="text-center text-success mb-4">Our Services</h2>
        <div className="row g-4">
          {/* Flights */}
          <div className="col-md-4">
            <div className="card service-card h-100 text-center p-3">
              <div className="service-icon">
                <i className="fas fa-plane"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">Flights</h5>
                <p className="card-text">Book flights to destinations across the globe at competitive prices.</p>
              </div>
            </div>
          </div>

          {/* Buses */}
          <div className="col-md-4">
            <div className="card service-card h-100 text-center p-3">
              <div className="service-icon">
                <i className="fas fa-bus-alt"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">Buses</h5>
                <p className="card-text">Enjoy comfortable and reliable bus journeys for your regional travel.</p>
              </div>
            </div>
          </div>

          {/* Trains */}
          <div className="col-md-4">
            <div className="card service-card h-100 text-center p-3">
              <div className="service-icon">
                <i className="fas fa-train"></i>
              </div>
              <div className="card-body">
                <h5 className="card-title">Trains</h5>
                <p className="card-text">Experience scenic and relaxing train travel with modern amenities.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container team-section">
        <h2 className="text-center mb-5">Meet Our Team</h2>
        <div className="row g-4">
          {/* Team Member 1 */}
          <div className="col-md-4">
            <div className="team-box text-center p-4">
              <img src="team-member-1.jpg" alt="Team Member 1" className="team-img mb-3" />
              <h4>Nikhila</h4>
              <p className="text-muted">Founder & CEO</p>
              <p>With over 10 years of experience in the travel industry, John leads our team with a passion for providing excellent travel experiences.</p>
              <p><strong>Contact:</strong> (123) 456-7890</p>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="col-md-4">
            <div className="team-box text-center p-4">
              <img src="team-member-2.jpg" alt="Team Member 2" className="team-img mb-3" />
              <h4>Jayasri</h4>
              <p className="text-muted">Operations Manager</p>
              <p>Jahnavi ensures everything runs smoothly behind the scenes, making sure our customers get the best service possible.</p>
              <p><strong>Contact:</strong> (987) 654-3210</p>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="col-md-4">
            <div className="team-box text-center p-4">
              <img src="team-member-3.jpg" alt="Team Member 3" className="team-img mb-3" />
              <h4>Sreeja</h4>
              <p className="text-muted">Customer Support Lead</p>
              <p>Jahnavi is always ready to assist customers with any issues or inquiries they have, providing top-notch customer service.</p>
              <p><strong>Contact:</strong> (555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <p>&copy; 2025 Book Your Ticket. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
