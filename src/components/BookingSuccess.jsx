import React from 'react';

const BookingSuccess = ({ from, to, date, trainClass, passengers, contact }) => {
  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md text-gray-800">
      <h2 className="text-2xl font-bold mb-4 text-green-600">Booking Successful</h2>
      <p className="mb-2"><strong>From:</strong> {from}</p>
      <p className="mb-2"><strong>To:</strong> {to}</p>
      <p className="mb-2"><strong>Date:</strong> {date}</p>
      <p className="mb-2"><strong>Train Class:</strong> {trainClass}</p>
      <p className="mb-2"><strong>Number of Passengers:</strong> {passengers}</p>
      <p className="mb-4"><strong>Contact:</strong> {contact}</p>
      <a href="/home" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition duration-200">Go to Home</a>
    </div>
  );
};

export default BookingSuccess;