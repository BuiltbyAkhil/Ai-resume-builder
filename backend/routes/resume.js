const express  = require('express');
const router   = express.Router();
const multer   = require('multer');
const pdfParse = require('pdf-parse');
const Resume   = require('../models/Resume');
const { protect } = require('../middleware/authMiddleware');
const { improveResume, scoreResume, matchJob, generateCoverLetter, parseResumeFromText } = require('../services/aiService');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// Get my resume
router.get('/', protect, async (req, res) => {
    try {
        const resume = await Resume.findOne({ user: req.user._id });
        res.json(resume || null);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Save / Update resume
router.post('/', protect, async (req, res) => {
    try {
        let resume = await Resume.findOne({ user: req.user._id });
        if (resume) {
            resume = await Resume.findOneAndUpdate(
                { user: req.user._id },
                { ...req.body, user: req.user._id },
                { new: true }
            );
        } else {
            resume = await Resume.create({ ...req.body, user: req.user._id });
        }
        res.json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Upload & parse PDF resume
router.post('/upload-pdf', protect, upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
        const data = await pdfParse(req.file.buffer);
        const parsed = await parseResumeFromText(data.text);
        res.json({ message: 'Resume parsed successfully!', resume: parsed });
    } catch (err) {
        res.status(500).json({ message: 'Failed to parse PDF: ' + err.message });
    }
});

// AI Improve resume
router.post('/improve', protect, async (req, res) => {
    try {
        const resume = await Resume.findOne({ user: req.user._id });
        if (!resume) return res.status(404).json({ message: 'Save your resume first' });
        const improved = await improveResume(resume);
        resume.summary    = improved.summary;
        resume.experience = improved.experience;
        resume.aiImproved = true;
        await resume.save();
        res.json({ message: 'Resume improved!', resume });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ATS Score
router.post('/score', protect, async (req, res) => {
    try {
        const resume = await Resume.findOne({ user: req.user._id });
        if (!resume) return res.status(404).json({ message: 'Save your resume first' });
        const result = await scoreResume(resume);
        resume.atsScore = result.score;
        await resume.save();
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Match job description
router.post('/match', protect, async (req, res) => {
    try {
        const { jobDescription } = req.body;
        if (!jobDescription) return res.status(400).json({ message: 'Job description is required' });
        const resume = await Resume.findOne({ user: req.user._id });
        if (!resume) return res.status(404).json({ message: 'Save your resume first' });
        const result = await matchJob(resume, jobDescription);
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Generate cover letter
router.post('/cover-letter', protect, async (req, res) => {
    try {
        const { jobDescription, company } = req.body;
        const resume = await Resume.findOne({ user: req.user._id });
        if (!resume) return res.status(404).json({ message: 'Save your resume first' });
        const coverLetter = await generateCoverLetter(resume, jobDescription, company);
        res.json({ coverLetter });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
