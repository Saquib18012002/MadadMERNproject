import express from 'express';
const router = express.Router();

// Simple knowledge base
const knowledgeBase = {
  "hello": "Hi there! How can I assist you with your home service needs today?",
  "hi": "Hello! What service are you looking for today?",
  "services": "We offer plumbing, electrical, cleaning, and many other home services.",
  "pricing": "Prices vary by service. Could you specify which service you're interested in?",
  "help": "I can help with service bookings, order tracking, and general inquiries.",
  "order": "For order inquiries, please visit the 'My Orders' section in your account.",
  "payment": "We accept credit cards, debit cards, and cash on delivery.",
  "default": "I'm sorry, I didn't understand that. Could you rephrase or ask about our services?"
};

router.post('/chat', (req, res) => {
  const userMessage = req.body.message.toLowerCase();
  let reply = knowledgeBase.default;

  // Check for matching keywords
  Object.keys(knowledgeBase).forEach(key => {
    if (userMessage.includes(key)) {
      reply = knowledgeBase[key];
    }
  });

  // Add some contextual responses
  if (userMessage.includes('book') || userMessage.includes('schedule')) {
    reply = "To book a service, please select the service you need from our homepage and follow the booking process.";
  }

  res.json({ reply });
});

export default router;