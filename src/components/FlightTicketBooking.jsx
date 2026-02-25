import React, { useState } from 'react';

const FlightTicketBooking = () => {
  const [flightDetails, setFlightDetails] = useState({});
  const [formStep, setFormStep] = useState(1);

  const showAvailableFlights = () => {
    setFormStep(2);
  };

  const proceedToBooking = (flightName, departureTime, arrivalTime) => {
    setFlightDetails({ flightName, departureTime, arrivalTime });
    setFormStep(3);
  };

  const showPassengerForm = () => {
    setFormStep(4);
  };

  const showPaymentForm = () => {
    setFormStep(5);
  };

  const confirmBooking = () => {
    setFormStep(6);
  };

  return (
    <div className="App">
      <style>{`
        body {
          background-image: url('/public/book2.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          font-family: 'Arial', sans-serif;
          color: #fff;
          margin: 0;
          display: flex;
          justify-content: center;
          align-items: flex-start; /* Align to top */
          height: 100vh;
          padding-top: 20px; /* Adjust top space */
        }

        .main-btn {
          background: linear-gradient(to right, #00b4db, #0083b0);
          color: white;
          font-size: 1.2rem;
          padding: 0.8rem 2rem;
          border: none;
          border-radius: 50px;
          box-shadow: 0 4px 15px rgba(0, 131, 176, 0.4);
          margin-top: 10%;
          cursor: pointer;
        }

        .main-btn:hover {
          background: linear-gradient(to right, #0083b0, #005f73);
        }

        .form-container {
          background-color: rgba(255, 255, 255, 0.95);
          padding: 3rem;
          border-radius: 1rem;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          margin: 2rem auto;
          width: 100%;
          max-width: 700px;
          animation: fadeIn 0.5s ease-out;
          color: #333;
        }

        h2, h4 {
          color: #0077b6;
        }

        .table th {
          background-color: #0077b6;
          color: white;
        }

        .btn {
          border-radius: 0.5rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="text-center">
        <button className="main-btn" onClick={showAvailableFlights}>Show Flights</button>
      </div>

      {formStep === 2 && (
        <div className="form-container">
          <h2 className="text-center">Available Flights</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Flight</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Indigo 6E-123', '07:00 AM', '09:45 AM', '₹5,800'],
                ['Air India AI-202', '08:30 AM', '11:00 AM', '₹6,200'],
                ['SpiceJet SG-456', '10:15 AM', '12:30 PM', '₹4,950'],
                ['Vistara UK-789', '01:00 PM', '03:15 PM', '₹7,100'],
              ].map(([flight, dep, arr, price]) => (
                <tr key={flight}>
                  <td>{flight}</td>
                  <td>{dep}</td>
                  <td>{arr}</td>
                  <td>{price}</td>
                  <td><button className="btn btn-primary" onClick={() => proceedToBooking(flight, dep, arr)}>Book</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formStep === 3 && (
        <div className="form-container">
          <h2 className="text-center">Passenger Info</h2>
          <form>
            <div className="mb-3">
              <label>Name</label>
              <input type="text" className="form-control" required />
            </div>
            <div className="mb-3">
              <label>Gender</label>
              <select className="form-control" required>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Age</label>
              <input type="number" className="form-control" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showPassengerForm}>Next</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 4 && (
        <div className="form-container">
          <h2 className="text-center">Flight Details</h2>
          <form>
            <div className="mb-3">
              <label>From</label>
              <input type="text" className="form-control" placeholder="e.g. Delhi" required />
            </div>
            <div className="mb-3">
              <label>To</label>
              <select className="form-control" required>
                <option>Select destination</option>
                <option>Mumbai</option>
                <option>Bangalore</option>
                <option>Hyderabad</option>
                <option>Chennai</option>
                <option>Dubai</option>
                <option>Singapore</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Date of Journey</label>
              <input type="date" className="form-control" required />
            </div>
            <div className="mb-3">
              <label>Contact</label>
              <input type="tel" className="form-control" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showPaymentForm}>Proceed to Payment</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 5 && (
        <div className="form-container">
          <h2 className="text-center">Payment Details</h2>
          <form>
            <div className="mb-3">
              <label>Card Number</label>
              <input type="text" className="form-control" required />
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Expiry</label>
                <input type="month" className="form-control" required />
              </div>
              <div className="col-md-6">
                <label>CVV</label>
                <input type="password" className="form-control" required />
              </div>
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={confirmBooking}>Confirm Payment</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 6 && (
        <div className="form-container text-center">
          <h4>🎉 Booking Confirmed!</h4>
          <p>Thank you for choosing our airline. Have a safe flight!</p>
        </div>
      )}
    </div>
  );
};

export default FlightTicketBooking;
