const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema({
    user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobTitle:       { type: String, required: true },
    company:        { type: String, required: true },
    jobUrl:         { type: String, default: '' },
    jobDescription: { type: String, default: '' },
    status:         { type: String, enum: ['saved', 'applied', 'interview', 'rejected', 'offered'], default: 'saved' },
    matchScore:     { type: Number, default: 0 },
    matchFeedback:  { type: String, default: '' },
    notes:          { type: String, default: '' },
    appliedDate:    { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('JobApplication', jobApplicationSchema);
