/**
 * analyzeResume.js
 * Sends resume + job description to Claude API and returns structured analysis.
 */

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

/**
 * @param {string} resume    - Resume text content
 * @param {string} job       - Job description text
 * @param {object} features  - Feature flags { skills, ats, reco, summary, cover, interview, salary }
 * @returns {Promise<object>} - Parsed analysis result
 */
export async function analyzeResume(resume, job, features = {}) {
  const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    throw new Error('Missing API key. Add REACT_APP_ANTHROPIC_API_KEY to your .env file.');
  }

  const prompt = buildPrompt(resume, job, features);

  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 3500,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  const raw = data.content.map((b) => b.text || '').join('');
  const clean = raw.replace(/```json|```/g, '').trim();

  try {
    return JSON.parse(clean);
  } catch {
    throw new Error('Failed to parse Claude response. Please try again.');
  }
}

function buildPrompt(resume, job, features) {
  return `You are an expert resume scanner, ATS specialist, and career coach. Carefully analyze the resume against the job description provided.

RESUME:
${resume.substring(0, 3500)}

JOB DESCRIPTION:
${job.substring(0, 2500)}

Return ONLY valid JSON (no markdown fences, no preamble, no extra text) matching this exact schema:

{
  "overallScore": <integer 0-100>,
  "verdict": "<one of: Excellent | Strong | Fair | Weak>",
  "subScores": [
    { "label": "Skills Match",      "value": <0-100> },
    { "label": "Experience Match",  "value": <0-100> },
    { "label": "Education Match",   "value": <0-100> },
    { "label": "Keyword Match",     "value": <0-100> }
  ],
  "matchedSkills":       [<up to 15 skills/technologies the candidate HAS that the job REQUIRES>],
  "missingSkills":       [<up to 12 required skills NOT found in resume>],
  "partialSkills":       [<up to 8 related but not exact skill matches>],
  "atsKeywordsFound":    [<up to 12 important ATS keywords present in resume>],
  "atsKeywordsMissing":  [<up to 10 important ATS keywords absent from resume>],
  "recommendations":     [<exactly 6 specific, actionable improvement tips as strings>],
  "summary":             "<2–3 paragraph professional assessment of candidate fit>",
  "coverLetter":         ${features.cover ? '"<full professional cover letter tailored to this specific role and company>"' : 'null'},
  "interviewQuestions":  ${features.interview ? '[{ "question": "<predicted question>", "hint": "<how to answer using resume experience>" }]' : '[]'},
  "salary":              ${features.salary ? '{ "min": "<e.g. $75,000>", "mid": "<e.g. $95,000>", "max": "<e.g. $120,000>", "currency": "USD", "note": "<brief context>" }' : 'null'}
}`;
}
