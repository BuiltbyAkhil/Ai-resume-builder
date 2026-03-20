const Groq = require('groq-sdk');
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODEL = 'llama3-8b-8192'; // Free & fast on Groq

const parseJSON = (text) => {
    const cleaned = text.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
};

const ask = async (prompt, max_tokens = 1024) => {
    const res = await client.chat.completions.create({
        model: MODEL,
        max_tokens,
        messages: [{ role: 'user', content: prompt }]
    });
    return res.choices[0].message.content;
};

// Improve resume summary and experience using AI
const improveResume = async (resume) => {
    const prompt = `
You are a professional resume writer. Improve this resume to be more impactful, professional and ATS-friendly.
Use strong action verbs and quantify achievements where possible.

Current Summary: ${resume.summary || 'Not provided'}
Experience: ${JSON.stringify(resume.experience)}
Skills: ${resume.skills.join(', ')}

Return ONLY valid JSON (no extra text):
{
  "summary": "improved summary here",
  "experience": [
    { "company": "", "role": "", "startDate": "", "endDate": "", "current": false, "description": "improved bullet points" }
  ]
}`;

    return parseJSON(await ask(prompt, 1200));
};

// Score resume out of 100 for ATS compatibility
const scoreResume = async (resume) => {
    const prompt = `
You are an ATS (Applicant Tracking System) expert. Score this resume out of 100.
Consider: keywords, formatting clarity, completeness, action verbs, quantified achievements.

Resume:
Name: ${resume.personalInfo?.fullName}
Summary: ${resume.summary}
Skills: ${resume.skills?.join(', ')}
Experience entries: ${resume.experience?.length}
Education entries: ${resume.education?.length}
Projects: ${resume.projects?.length}

Return ONLY a JSON object:
{ "score": 75, "feedback": "brief feedback here", "improvements": ["tip 1", "tip 2", "tip 3"] }`;

    return parseJSON(await ask(prompt, 400));
};

// Match resume against job description
const matchJob = async (resume, jobDescription) => {
    const prompt = `
You are a recruitment expert. Compare this resume against the job description and give a match score.

Resume Summary: ${resume.summary}
Resume Skills: ${resume.skills?.join(', ')}
Resume Experience: ${resume.experience?.map(e => e.role + ' at ' + e.company).join(', ')}

Job Description: ${jobDescription}

Return ONLY valid JSON:
{
  "matchScore": 78,
  "matchedSkills": ["skill1", "skill2"],
  "missingSkills": ["skill3", "skill4"],
  "feedback": "overall feedback",
  "suggestion": "how to improve resume for this job"
}`;

    return parseJSON(await ask(prompt, 500));
};

// Generate cover letter
const generateCoverLetter = async (resume, jobDescription, company) => {
    const prompt = `
Write a professional cover letter for this candidate applying to ${company}.

Candidate Name: ${resume.personalInfo?.fullName}
Skills: ${resume.skills?.join(', ')}
Summary: ${resume.summary}
Job Description: ${jobDescription}

Write a 3-paragraph cover letter. Return ONLY the cover letter text, no extra formatting.`;

    return await ask(prompt, 600);
};

module.exports = { improveResume, scoreResume, matchJob, generateCoverLetter };
