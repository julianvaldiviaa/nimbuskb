import React, { useState } from 'react';
import Swal from 'sweetalert2';

const BuyForm = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [policy, setPolicy] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardType, setCardType] = useState('unknown');

  // Lógica de detección y formato de tarjeta
  const handleCardChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) return;
    if (value.startsWith('4')) setCardType('visa');
    else if (/^(5[1-5]|2[2-7])/.test(value)) setCardType('mastercard');
    else setCardType('unknown');
    setCardNumber(value.replace(/(\d{4})(?=\d)/g, '$1 '));
  };

  // Formato MM/YY automático
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) return;
    if (value.length >= 3) {
      setExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setExpiry(value);
    }
  };

  const isFormValid = 
    email.includes('@') && 
    name.trim().length > 3 && 
    cardNumber.replace(/\s/g, '').length === 16 && 
    expiry.length === 5 && 
    cvc.length >= 3 && 
    policy;

  const handlePayment = (e) => {
    e.preventDefault();
    Swal.fire({
      title: 'Payment Successful',
      text: 'Your Vapor75 is on the way!',
      icon: 'success',
      confirmButtonColor: '#2563eb',
    });
  };

  return (
    <div className="w-full max-w-md bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
      <form onSubmit={handlePayment} className="space-y-6">
        
        {/* User Info Section */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none transition-colors text-gray-700 placeholder-gray-300"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none transition-colors text-gray-700 placeholder-gray-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Card Section */}
        <div className="space-y-4 pt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Card Number"
              className="w-full py-3 border-b border-gray-200 focus:border-blue-600 outline-none transition-colors tracking-[0.2em] text-gray-700 placeholder-gray-300"
              value={cardNumber}
              onChange={handleCardChange}
            />
            <div className="absolute right-0 top-3 text-[10px] font-bold uppercase tracking-widest text-blue-600">
              {cardType !== 'unknown' && cardType}
            </div>
          </div>

          <div className="flex gap-10">
            <input
              type="text"
              placeholder="MM/YY"
              className="w-1/2 py-3 border-b border-gray-200 focus:border-blue-600 outline-none transition-colors placeholder-gray-300"
              value={expiry}
              onChange={handleExpiryChange}
            />
            <input
              type="text"
              placeholder="CVC"
              className="w-1/2 py-3 border-b border-gray-200 focus:border-blue-600 outline-none transition-colors placeholder-gray-300"
              value={cvc}
              onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
            />
          </div>
        </div>

        {/* Policy */}
        <div className="flex items-center gap-3 pt-2">
          <input 
            type="checkbox" 
            id="policy" 
            className="rounded-full accent-blue-600"
            checked={policy}
            onChange={(e) => setPolicy(e.target.checked)}
          />
          <label htmlFor="policy" className="text-[11px] text-gray-400 leading-tight">
            I agree to the Terms of Service and Privacy Policy.
          </label>
        </div>

        {/* Button */}
        <button
          disabled={!isFormValid}
          className={`w-full py-4 rounded-full text-xs font-black uppercase tracking-[0.3em] transition-all ${
            isFormValid 
            ? "bg-blue-600 text-white shadow-xl shadow-blue-100 hover:scale-[1.02]" 
            : "bg-gray-50 text-gray-300 cursor-not-allowed"
          }`}
        >
          Complete Order — $99
        </button>
      </form>
    </div>
  );
};

export default BuyForm;