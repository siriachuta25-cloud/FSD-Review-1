import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Home = () => {
  return (
    <div style={{ position: "relative", minHeight: "100vh", maxWidth: "2800px", margin: "0 auto" }}>
      <style>
        {`
          * {
            box-sizing: border-box;
          }

          html, body {
            height: 100%;
            margin: 0;
            font-family: 'Segoe UI', sans-serif;
            display: flex;
            flex-direction: column;
          }

          body {
            background-color: black;
            color: white;
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            animation: backgroundAnimation 30s infinite;
          }

          @keyframes backgroundAnimation {
            0% { background-image: url('/public/book2.jpg'); }
            20% { background-image: url('/public/book23.jpg'); }
            40% { background-image: url('/public/book24.jpg'); }
            60% { background-image: url('/public/book25.jpg'); }
            80% { background-image: url('/publicbook2.jpg'); }
            100% { background-image: url('/public/book23.jpg'); }
          }

          main {
            flex: 1;
            padding-bottom: 100px;
          }

          .footer {
            background-color: #333;
            color: white;
            padding: 20px 0;
            width: 100%;
            position: fixed;
            bottom: -100px;
            left: 0;
            right: 0;
            transition: bottom 0.3s ease-in-out;
          }

          .footer.show {
            bottom: 0;
          }

          .footer a {
            text-decoration: none;
          }

          .custom-search-input {
            color: black;
          }

          .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: none;
            z-index: 999;
          }

          .welcome-card {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 30px;
            backdrop-filter: blur(10px);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .welcome-card:hover {
            transform: scale(1.01);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          }

          .text-gradient {
            background: linear-gradient(90deg, #0d6efd, #000000);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-size: 200% auto;
            animation: blueFade 4s ease-in-out infinite alternate;
          }

          @keyframes blueFade {
            from {
              background-position: 0% 50%;
            }
            to {
              background-position: 100% 50%;
            }
          }

          .welcome-card .lead {
            color: black;
            font-size: 1.15rem;
            font-weight: 500;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
          }

          .welcome-card .lead b {
            color: black;
            font-weight: 600;
          }

          .welcome-card a.btn:hover {
            text-decoration: underline;
          }

          .welcome-card a.btn {
            border-radius: 30px;
            font-weight: 500;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .welcome-card a.btn:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
          }

          .container {
            margin-top: 50px;
            margin-bottom: 50px;
          }

          .display-5 {
            font-size: 3rem;
          }

          .fs-5 {
            font-size: 1.25rem;
          }

          .text-center {
            text-align: center;
          }
        `}
      </style>

      <div className="overlay"></div>

      <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{ width: "100vw", paddingLeft: "25px", paddingRight: "25px" }}>
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img
              src="/public/book1.jpg"
              alt="Logo"
              width="35"
              height="35"
              className="d-inline-block align-text-top"
            />
            <i>BookYourTicket</i>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item d-flex align-items-center">
                <Link className="nav-link active d-flex align-items-center">
                  <img
                    src="/public/book5.jpg"
                    alt="Home Logo"
                    width="34"
                    height="25"
                    className="me-2"
                  />
                  <b>Home</b>
                </Link>
              </li>
              <li className="nav-item d-flex align-items-center">
                <Link className="nav-link active d-flex align-items-center" to="/components/About">
                  <img
                    src="/public/book7.jpg"
                    alt="About Us Logo"
                    width="40"
                    height="30"
                    className="me-2"
                  />
                  <b>About Us</b>
                </Link>
              </li>
              <li className="nav-item d-flex align-items-center">
                <Link className="nav-link active d-flex align-items-center" to="/components/buses">
                  <img
                    src="/public/book3.jpg"
                    width="40"
                    height="30"
                    className="me-2"
                  />
                  <b>Buses</b>
                </Link>
              </li>
              <Link className="nav-link active d-flex align-items-center" to="/components/TrainTicketBooking">
                <img
                  src="/public/book4.jpg"
                  width="30"
                  height="30"
                  className="me-2"
                />
                <b>Trains</b>
              </Link>
              <Link className="nav-link active d-flex align-items-center" to="/components/FlightTicketBooking">
                <img
                  src="/public/book11.jpg"
                  width="40"
                  height="30"
                  className="me-2"
                />
                <b>Flights</b>
              </Link>
              <li className="nav-item d-flex align-items-center">
                <Link className="nav-link active d-flex align-items-center" to="/components/FAQ">
                  <img
                    src="/public/book8.jpg"
                    alt="FAQ Logo"
                    width="30"
                    height="30"
                    className="me-2"
                  />
                  <b>FAQ</b>
                </Link>
              </li>
            </ul>
          </div>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link btn btn-outline-primary text-dark" to="/components/registration">
                Login / Register
              </Link>
            </li>
          </ul>
        </div>
      </nav>
 <main style={{ flex: 1, paddingBottom: "100px" }}>
        <div className="container my-5">
          <div className="row justify-content-center">
            <div className="col-lg-10000 col-xl-800">
              <div className="card welcome-card text-center p-4">
                <div className="card-body">
                  <h1 className="display-5 fw-bold text-gradient mb-3">
                    Welcome to <span className="text-gradient">BookYourTicket</span>
                  </h1>
                  <p className="lead mb-4">
                    Your one-stop solution to book <b>buses</b>, <b>trains</b>, <b>flights</b>, and <b>hotels</b> with ease.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="bg-light py-1">
        <div className="container">
          <h2 className="text-center text-primary mb-1">Popular Destinations</h2>
          <div className="scrolling-wrapper d-flex flex-nowrap overflow-auto">
            <a href="/components/Paris" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book14.jpg"
                  className="card-img-top"
                  alt="Paris"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Paris</h6>
                </div>
              </div>
            </a>
            <a href="/components/Maldives" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book13.jpg"
                  className="card-img-top"
                  alt="Maldives"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Maldives</h6>
                </div>
              </div>
            </a>
            <a href="/components/Newyork" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book15.jpg"
                  className="card-img-top"
                  alt="New York"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">New York</h6>
                </div>
              </div>
            </a>
            <a href="/components/Dubai" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book17.jpg"
                  className="card-img-top"
                  alt="Dubai"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Dubai</h6>
                </div>
              </div>
            </a>
            <a href="/components/BaliGateway" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book52.jpg"
                  className="card-img-top"
                  alt="Bali"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Bali</h6>
                </div>
              </div>
            </a>
            <a href="/components/Agra" className="d-block">
              <div className="card border-0 shadow-sm me-3" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book20.jpg"
                  className="card-img-top"
                  alt="Agra"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Agra</h6>
                </div>
              </div>
            </a>
            <a href="/components/ArakuValley" className="d-block">
              <div className="card border-0 shadow-sm" style={{ minWidth: "200px", maxHeight: "300px" }}>
                <img
                  src="/public/book22.jpg"
                  className="card-img-top"
                  alt="Araku"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="mb-0">Araku</h6>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer>
        <p>&copy; 2025 Book Your Ticket. All rights reserved.</p>
      </footer>
      
    </div>
  );
};

export default Home;