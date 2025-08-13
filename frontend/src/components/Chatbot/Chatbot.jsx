import React, { useState } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm Madad Assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const services = [
    "Automobile services",
    "Carpentry",
    "House cleaning",
    "Laundry",
    "Electrician",
    "Painter",
    "Plumber",
    "Gardener"
  ];

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      // Add user message
      const newMessage = {
        text: inputValue,
        sender: 'user'
      };
      setMessages([...messages, newMessage]);
      setInputValue('');

      // Generate bot response
      setTimeout(() => {
        let response;
        const message = inputValue.toLowerCase();
        
        if (message.includes('service') || message.includes('help') || message.includes('offer')) {
          response = `We offer these services:\n${services.map(s => `• ${s}`).join('\n')}`;
        } 
        else if (message.includes('book') || message.includes('schedule')) {
          response = "You can book services through our website or app:\n1. Select the service you need\n2. Choose your preferred professional\n3. Pick a date/time\n4. Complete payment";
        }
        else if (message.includes('multiple') || message.includes('several')) {
          response = "Yes! You can book multiple services at once. Just add them to your cart before checkout.";
        }
        else if (message.includes('discount') || message.includes('offer') || message.includes('promo')) {
          response = "We regularly offer discounts for first-time users and bundle services. Check our Offers page for current promotions!";
        }
        else if (message.includes('price') || message.includes('cost') || message.includes('rate')) {
          response = "Prices vary by service and location. You'll see exact pricing when you select a service to book.";
        }
        else if (message.includes('payment') || message.includes('pay') || message.includes('method')) {
          response = "We accept:\n• Credit/Debit cards\n• Mobile payments\n• Cash on delivery\n• Online wallets";
        }
        else if (message.includes('update') || message.includes('change') || message.includes('address') || message.includes('phone')) {
          response = "To update your details:\n1. Go to My Account\n2. Select Profile Settings\n3. Edit your information\n4. Save changes";
        }
        else {
          response = "How can I assist you with our home services today?";
        }

        const botMessage = {
          text: response,
          sender: 'bot'
        };
        setMessages(prev => [...prev, botMessage]);
      }, 800);
    }
  };

  return (
    <div className="chatbot-container">
      {!isOpen ? (
        <button className="chatbot-button" onClick={() => setIsOpen(true)}>
          💬
        </button>
      ) : (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Madad Assistant</h3>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;