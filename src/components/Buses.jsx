import React, { useState } from 'react';

const Buses = () => {
  const [busDetails, setBusDetails] = useState({});
  const [formStep, setFormStep] = useState(1);

  const showAvailableBuses = () => {
    setFormStep(2);
  };

  const proceedToBooking = (busName, departureTime, arrivalTime) => {
    setBusDetails({ busName, departureTime, arrivalTime });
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
      <div>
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

            .show-buses-btn {
              background: linear-gradient(to right, #1e88e5, #42a5f5);
              color: white;
              font-size: 1.2rem;
              padding: 0.8rem 2rem;
              border: none;
              border-radius: 50px;
              box-shadow: 0 4px 15px rgba(30, 136, 229, 0.4);
              transition: all 0.3s ease;
              position: absolute;
              top: 10%;
              left: 50%;
              transform: translateX(-50%);
            }

            .show-buses-btn:hover {
              background: linear-gradient(to right, #1565c0, #1e88e5);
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

            .hidden {
              display: none;
            }

            h2, h4 {
              color: #0d6efd;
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
              background-color: #0d6efd;
              color: white;
            }

            tr:nth-child(even) {
              background-color: #f2f2f2;
            }

            tr:hover {
              background-color: #e3f2fd;
            }

            .btn, .btn-success {
              border-radius: 0.5rem;
            }

            .alert-info {
              background-color: #e3f2fd;
              border: 1px solid #90caf9;
              color: #0d47a1;
            }

            .alert-success, .alert-danger {
              font-size: 1.1rem;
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
      </div>

      <div className="text-center mt-5">
        <button className="show-buses-btn" onClick={showAvailableBuses}>Show Buses</button>
      </div>

      {formStep === 2 && (
        <div id="busesSection" className="container form-container">
          <h2 className="text-center mb-4">Available Bus Travels</h2>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Travel Name</th>
                <th>Departure Time</th>
                <th>Arrival Time</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>GreenLine Express</td>
                <td>08:00 AM</td>
                <td>11:30 AM</td>
                <td>₹3,000</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('GreenLine Express', '08:00 AM', '11:30 AM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>MetroBus</td>
                <td>09:15 AM</td>
                <td>12:45 PM</td>
                <td>₹2,500</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('MetroBus', '09:15 AM', '12:45 PM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>Skyline Travels</td>
                <td>10:00 AM</td>
                <td>01:00 PM</td>
                <td>₹2,000</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('Skyline Travels', '10:00 AM', '01:00 PM')}>Book Now</button></td>
              </tr>
              <tr>
                <td>SilverStar Lines</td>
                <td>11:30 AM</td>
                <td>03:00 PM</td>
                <td>₹3,500</td>
                <td><button className="btn btn-primary" onClick={() => proceedToBooking('SilverStar Lines', '11:30 AM', '03:00 PM')}>Book Now</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {formStep === 3 && (
        <div id="passengerInfoSection" className="container form-container">
          <h2 className="text-center mb-4">Enter Passenger Information</h2>
          <form id="passengerInfoForm">
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="passengerName" className="form-label">Name</label>
                <input type="text" className="form-control" id="passengerName" name="passengerName" placeholder="Enter Name" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="passengerGender" className="form-label">Gender</label>
                <select className="form-control" id="passengerGender" name="passengerGender" required>
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="passengerAge" className="form-label">Age</label>
                <input type="number" className="form-control" id="passengerAge" name="passengerAge" placeholder="Enter Age" required />
              </div>
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showTravelDetailsForm}>Next</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 4 && (
        <div id="formSection" className="container form-container">
          <h2 className="text-center mb-4">Bus Ticket Registration</h2>
          <form id="bookingForm" action="#" method="post">
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="from" className="form-label">From</label>
                <input type="text" className="form-control" id="from" name="from" placeholder="Enter From Location" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="to" className="form-label">To</label>
                <select className="form-control" id="to" name="to" required>
                  <option value="">Select Destination Location</option>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="Miami">Miami</option>
                  <option value="Dallas">Dallas</option>
                  <option value="Seattle">Seattle</option>
                  <option value="Boston">Boston</option>
                  <option value="Paris">Paris</option>
                  <option value="Maldives">Maldives</option>
                  <option value="Agra">Agra</option>
                  <option value="Dubai">Dubai</option>
                  <option value="Bali">Bali</option>
                  <option value="Araku">Araku</option>
                </select>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="date" className="form-label">Travel Date</label>
                <input type="date" className="form-control" id="date" name="date" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="passengers" className="form-label">Passengers</label>
                <input type="number" className="form-control" id="passengers" name="passengers" min="1" max="10" placeholder="Number of Passengers" required />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="contact" className="form-label">Contact Number</label>
              <input type="tel" className="form-control" id="contact" name="contact" placeholder="Enter Your Contact Number" required />
            </div>
            <div className="text-center">
              <button type="button" className="btn btn-success" onClick={showPaymentForm}>Pay Now</button>
            </div>
          </form>
        </div>
      )}

      {formStep === 5 && (
        <div id="paymentForm" className="payment-form">
          <h4 className="text-center mt-4">Payment Information</h4>
          <form id="paymentDetailsForm" action="#" method="post">
            <div className="mb-3">
              <label htmlFor="cardNumber" className="form-label">Card Number</label>
              <input type="text" className="form-control" id="cardNumber" name="cardNumber" placeholder="Enter your card number" required />
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="expiryDate" className="form-label">Expiry Date</label>
                <input type="month" className="form-control" id="expiryDate" name="expiryDate" placeholder="Expiry Date" required />
              </div>
              <div className="col-md-6">
                <label htmlFor="cvv" className="form-label">CVV</label>
                <input type="text" className="form-control" id="cvv" name="cvv" placeholder="Enter CVV" required />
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
          <h4 className="text-center">Payment Successful! Your ticket has been booked.</h4>
          <p className="text-center">Thank you for booking with us. We wish you a pleasant journey!</p>
        </div>
      )}
    </div>
  );
};

export default Buses;