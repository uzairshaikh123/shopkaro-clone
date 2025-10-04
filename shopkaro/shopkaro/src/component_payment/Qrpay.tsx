import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface QrpayProps {
  value: string;
}

const Qrpay: React.FC<QrpayProps> = ({ value }) => {
  return (
    <div id="qr">
      <QRCodeSVG value={value} size={256} />
    </div>
  );
};

export default Qrpay;
