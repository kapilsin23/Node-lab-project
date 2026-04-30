const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/auth');

// Protect all course routes
router.use(authMiddleware);

router.get('/courses', courseController.index);
router.get('/course/new', courseController.new);
router.post('/courses', courseController.create);
router.get('/courses/:id', courseController.show);
router.get('/courses/:id/edit', courseController.edit);
router.post('/courses/:id/update', courseController.update);
router.post('/courses/:id/delete', courseController.delete);

module.exports = router;
