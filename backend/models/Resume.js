const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    personalInfo: {
        fullName: { type: String, default: '' },
        email:    { type: String, default: '' },
        phone:    { type: String, default: '' },
        location: { type: String, default: '' },
        linkedin: { type: String, default: '' },
        github:   { type: String, default: '' },
        website:  { type: String, default: '' },
    },
    summary: { type: String, default: '' },
    experience: [{
        company:     { type: String },
        role:        { type: String },
        startDate:   { type: String },
        endDate:     { type: String },
        current:     { type: Boolean, default: false },
        description: { type: String },
    }],
    education: [{
        institution: { type: String },
        degree:      { type: String },
        field:       { type: String },
        year:        { type: String },
        grade:       { type: String },
    }],
    skills:    [{ type: String }],
    projects: [{
        name:        { type: String },
        description: { type: String },
        tech:        { type: String },
        link:        { type: String },
    }],
    certifications: [{
        name:   { type: String },
        issuer: { type: String },
        year:   { type: String },
    }],
    atsScore:   { type: Number, default: 0 },
    aiImproved: { type: Boolean, default: false },
    template:   { type: String, default: 'modern' },
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
