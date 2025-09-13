import express from 'express';
import {
  getNotifications,
  getNotification,
  createNotification,
  updateNotification,
  deleteNotification,
  markAsRead,
  markAsUnread,
  archiveNotification,
  getNotificationStats
} from '../controllers/notificationController.js';

const router = express.Router();

// Stats route (should be before /:id routes)
router.get('/stats', getNotificationStats);

// CRUD routes
router.route('/')
  .get(getNotifications)
  .post(createNotification);

router.route('/:id')
  .get(getNotification)
  .put(updateNotification)
  .delete(deleteNotification);

// Status update routes
router.patch('/:id/read', markAsRead);
router.patch('/:id/unread', markAsUnread);
router.patch('/:id/archive', archiveNotification);

export default router;