import React, { useState } from 'react';

const TrainTicketBooking = () => {
  const [trainDetails, setTrainDetails] = useState({});
  const [formStep, setFormStep] = useState(1);

  const showAvailableTrains = () => {
    setFormStep(2);
  };

  const proceedToBooking = (trainName, departureTime, arrivalTime) => {
    setTrainDetails({ trainName, departureTime, arrivalTime });
    setFormStep(3);
  };

  const showTravelDetailsForm = () => {
    setFormStep(4);
  };

  const showPaymentForm = () => {
    setFormStep(5);
  };

  const processPayment = () => {
    setFormStep(6);
  };

  return (
    <div className="App">
      <style>
        {`
          body {
            background-image: url('/public/book2.jpg');
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
            font-family: 'Arial', sans-serif;
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            flex-direction: column;
          }

          .show-trains-btn {
            background: linear-gradient(to right, #4caf50, #81c784);
            color: white;
            font-size: 1.2rem;
            padding: 0.8rem 2rem;
            border: none;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
            transition: all 0.3s ease;
            position: absolute;
            top: 10%;
            left: 50%;
            transform: translateX(-50%);
          }

          .show-trains-btn:hover {
            background: linear-gradient(to right, #388e3c, #4caf50);
            transform: translateY(-2px);
          }

          .form-container {
            background-color: rgba(255, 255, 255, 0.95);
            padding: 3rem;
            border-radius: 1rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            margin-top: 3rem;
            animation: fadeIn 0.7s ease-out;
            width: 100%;
            max-width: 600px;
          }

          .hidden { display: none; }

          h2, h4 {
            color: #2e7d32;
            text-shadow: 1px 1px 3px rgba(0,0,0,0.2);
          }

          .table {
            width: 100%;
          }

          th, td {
            padding: 1rem;
            text-align: center;
            border: 1px solid #ddd;
          }

          th {
            background-color: #2e7d32;
            color: white;
          }

          tr:nth-child(even) {
            background-color: #f2f2f2;
          }

          tr:hover {
            background-color: #e8f5e9;
          }

          .btn, .btn-success {
            border-radius: 0.5rem;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          #paymentForm, #confirmation {
            background-color: white !important;
          }
        `}
      </style>

      <div className="text-center mt-5">
        <button className="show-trains-btn" onClick={showAvailableTrains}>Show Trains</button>
      </div>

      {formStep === 2 && (
        <div className="container form-container">
          <h2 className="text-center mb-4">Available Train Services</h2>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Train Name</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Shatabdi Express</td>
                <td>06:30 AM</td>
                <td>10:45 AM</td>
                <td>₹1,500</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('Shatabdi Express', '06:30 AM', '10:45 AM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>Rajdhani Express</td>
                <td>07:00 AM</td>
                <td>01:00 PM</td>
                <td>₹2,000</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('Rajdhani Express', '07:00 AM', '01:00 PM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>Duronto Express</td>
                <td>08:15 AM</td>
                <td>12:30 PM</td>
                <td>₹1,800</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('Duronto Express', '08:15 AM', '12:30 PM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>Intercity Express</td>
                <td>09:00 AM</td>
                <td>01:15 PM</td>
                <td>₹1,200</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('Intercity Express', '09:00 AM', '01:15 PM')}>Book Now</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {formStep === 3 && (
        <div className="container form-container">
          <h2 className="text-center mb-4">Enter Passenger Information</h2>
          <form>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="name" placeholder="name" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="gender" className="form-label">Gender</label>
                <select className="form-control" id="gender" required>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="age" className="form-label">Age</label>
              <input type="number" className="form-control" id="age" placeholder="age" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showTravelDetailsForm}>Next</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 4 && (
        <div className="container form-container">
          <h2 className="text-center mb-4">Train Ticket Registration</h2>
          <form>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="from" className="form-label">From</label>
                <input type="text" className="form-control" id="from" placeholder="from" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="to" className="form-label">To</label>
                <select className="form-control" id="to" required>
                  <option value="">Select Destination</option>
                  <option>Hyderabad</option>
                  <option>Mumbai</option>
                  <option>Kolkata</option>
                  <option>Chennai</option>
                  <option>Bangalore</option>
                  <option>Pune</option>
                  <option>Araku</option>
                  <option>Vizag</option>
                  <option>Jaipur</option>
                </select>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="date" className="form-label">Travel Date</label>
                <input type="date" className="form-control" id="date" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="passengers" className="form-label">Passengers</label>
                <input type="number" className="form-control" id="passengers" placeholder="e.g. 2" min="1" max="10" required />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="contact" className="form-label">Contact Number</label>
              <input type="tel" className="form-control" id="contact" placeholder="e.g. 9876543210" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showPaymentForm}>Pay Now</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 5 && (
        <div id="paymentForm" className="form-container">
          <h4 className="text-center">Payment Information</h4>
          <form>
            <div className="mb-3">
              <label htmlFor="cardNumber" className="form-label">Card Number</label>
              <input type="text" className="form-control" id="cardNumber" placeholder="cardnumber" required />
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="expiryDate" className="form-label">Expiry Date</label>
                <input type="month" className="form-control" id="expiryDate" placeholder="expiryDate" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="cvv" className="form-label">CVV</label>
                <input type="text" className="form-control" id="cvv" placeholder="cvv" required />
              </div>
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={processPayment}>Submit Payment</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 6 && (
        <div id="confirmation" className="form-container">
          <h4 className="text-center">Payment Successful! Your train ticket is confirmed.</h4>
          <p className="text-center">Thank you for booking with us. Have a safe journey!</p>
        </div>
      )}
    </div>
  );
};

export default TrainTicketBooking;