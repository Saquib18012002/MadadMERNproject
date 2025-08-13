import express from 'express';
import authMiddleware from '../middleware/auth.js';
import Feedback from '../models/feedbackModel.js';

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { serviceId, rating, comment } = req.body;
    const feedback = new Feedback({
      userId: req.userId,
      serviceId,
      rating,
      comment
    });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;