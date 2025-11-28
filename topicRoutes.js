const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createTopic, getTopics, updateTopic, deleteTopic } = require('../controllers/topicController');

router.route('/').post(protect, createTopic).get(protect, getTopics);
router.route('/:id').put(protect, updateTopic).delete(protect, deleteTopic);

module.exports = router;
