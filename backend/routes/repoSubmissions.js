const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/repoSubmissionController');
const { protect, restrictTo } = require('../middleware/auth');

// ── Maintainer (any authenticated user) ───────────────────────────────────────
router.post('/', protect, ctrl.createSubmission);
router.get('/mine', protect, ctrl.getMySubmissions);

// ── Admin only ─────────────────────────────────────────────────────────────────
router.get('/', protect, restrictTo('admin'), ctrl.getSubmissions);
router.patch('/:id/approve', protect, restrictTo('admin'), ctrl.approveSubmission);
router.patch('/:id/reject', protect, restrictTo('admin'), ctrl.rejectSubmission);

module.exports = router;
