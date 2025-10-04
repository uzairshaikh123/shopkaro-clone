// src/pages/PaymentPage.jsx

import React from 'react';
import Qrpay from '../components/Qrpay'; // Correct path to your Qrpay component

const PaymentPage = () => {
  // In a real application, you would get these values from an API call
  // or a state management system (e.g., Redux, Context API).
  const orderTotal = 250.50; // Example amount
  const orderId = "SHOPKARO-" + new Date().getTime(); // Example unique ID

  return (
    <div>
      <h1>Scan to Pay with UPI</h1>
      <p>Please scan the QR code below to complete your payment of ₹{orderTotal}.</p>
      
      {/* Pass the dynamic values as props to the Qrpay component */}
      <Qrpay orderAmount={orderTotal} orderId={orderId} />

      <p>Note: After a successful payment, the page will not automatically update.</p>
    </div>
  );
};

export default PaymentPage;