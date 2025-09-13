import express from 'express';
import {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  getStatistics,
  updateHelpfulness,
  bulkUpdateStatus
} from '../controllers/reviewController.js';

const router = express.Router();

// GET /api/reviews - Get all reviews with filtering and pagination
router.get('/', getReviews);

// GET /api/reviews/statistics - Get review statistics
router.get('/statistics', getStatistics);

// GET /api/reviews/:id - Get single review by ID
router.get('/:id', getReviewById);

// POST /api/reviews - Create new review
router.post('/', createReview);

// PUT /api/reviews/:id - Update review
router.put('/:id', updateReview);

// DELETE /api/reviews/:id - Delete review
router.delete('/:id', deleteReview);

// POST /api/reviews/:id/helpfulness - Update review helpfulness
router.post('/:id/helpfulness', updateHelpfulness);

// POST /api/reviews/bulk/update-status - Bulk update review status
router.post('/bulk/update-status', bulkUpdateStatus);

export default router;