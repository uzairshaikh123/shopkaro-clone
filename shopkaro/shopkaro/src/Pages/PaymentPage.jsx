import React from 'react';
import Qrpay from '../component_payment/Qrpay';

const PaymentPage = () => {
  const orderTotal = 250.50; 
  const orderId = "SHOPKARO-" + new Date().getTime();
  const upiId = "8180842986@ybl"; 
  const yourName = "Shantanu Bagde"; 

  const upiUri = `upi://pay?pa=${upiId}&pn=${yourName}&am=${orderTotal}&cu=INR&tn=${orderId}`;

  return (
    <div>
      <h1>Scan to Pay with UPI</h1>
      <p>Please scan the QR code below to complete your payment of ₹{orderTotal}.</p>
      <Qrpay value={upiUri} />
      <p style={{ marginTop: '20px', fontSize: '12px', color: '#888' }}>
        Note: This is a direct UPI transaction.
      </p>
    </div>
  );
};

export default PaymentPage;