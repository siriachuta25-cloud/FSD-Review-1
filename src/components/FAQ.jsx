import React, { useState } from 'react';

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const toggleAccordion = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <div
      style={{
        backgroundImage: "url('/public/book2.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        width: '100vw',

        backgroundColor: '#f8f9fa',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        overflow: 'auto', // add this if your screen isn't wide enough
      }}
    >
      <div
        style={{
          maxWidth: '3000px',
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#0d6efd',
          }}
        >
          Frequently Asked Questions
        </h2>

        {[{
          q: "How do I book a trip on your website?",
          a: "Booking is simple! Just enter your travel details on our homepage, choose your flight or package, and follow the prompts to complete payment."
        }, {
          q: "Can I cancel or reschedule my trip?",
          a: "Yes! Most bookings can be modified or canceled. Please check the cancellation policy of your airline or hotel before making changes."
        }, {
          q: "Is my payment information secure?",
          a: "Absolutely. We use SSL encryption and comply with the latest PCI DSS standards to ensure your information stays safe."
        }, {
          q: "Do you offer travel insurance?",
          a: "Yes, we offer optional travel insurance at checkout to protect you against unforeseen circumstances."
        }, {
          q: "How do I contact customer support?",
          a: <>You can reach us 24/7 via our <a href="#">Contact Us</a> page, email at <strong>support@byt.com</strong>, or call us at <strong>2345678910</strong>.</>
        }].map((item, i) => (
          <div key={i} style={{ marginBottom: '12px' }}>
            <button
              onClick={() => toggleAccordion(i)}
              style={{
                width: '100%',
                padding: '12px',
                textAlign: 'left',
                backgroundColor: '#0d6efd',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              {item.q}
            </button>
            {open === i && (
              <div
                style={{
                  padding: '10px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '5px',
                  marginTop: '5px',
                  fontSize: '15px',
                  color: '#333',
                }}
              >
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;