const express        = require('express');
const router         = express.Router();
const JobApplication = require('../models/JobApplication');
const { protect }    = require('../middleware/authMiddleware');

// Get all my applications
router.get('/', protect, async (req, res) => {
    try {
        const jobs = await JobApplication.find({ user: req.user._id }).sort('-createdAt');
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new application
router.post('/', protect, async (req, res) => {
    try {
        const job = await JobApplication.create({ ...req.body, user: req.user._id });
        res.status(201).json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update application status / notes
router.put('/:id', protect, async (req, res) => {
    try {
        const job = await JobApplication.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true }
        );
        if (!job) return res.status(404).json({ message: 'Application not found' });
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete application
router.delete('/:id', protect, async (req, res) => {
    try {
        await JobApplication.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        res.json({ message: 'Application deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
