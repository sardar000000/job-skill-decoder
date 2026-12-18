'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
loadEnvFile(path.join(ROOT, '.env'));

const PORT = Number(process.env.PORT || 3000);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const MAX_DESCRIPTION_LENGTH = 12000;
const MAX_BODY_LENGTH = 200000;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator < 1) continue;
    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_LENGTH) {
        reject(new Error('Request body is too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(new Error('Please send valid JSON.'));
      }
    });
    req.on('error', reject);
  });
}

const SKILL_CATALOG = [
  { name: 'Python', aliases: ['python'], category: 'Language', priority: 'essential', why: 'It is the main language used to write the application logic.' },
  { name: 'HTML', aliases: ['html', 'html5'], category: 'Web fundamentals', priority: 'essential', why: 'It gives web pages their structure.' },
  { name: 'CSS', aliases: ['css', 'css3'], category: 'Web fundamentals', priority: 'essential', why: 'It controls the layout and visual design of web pages.' },
  { name: 'JavaScript', aliases: ['javascript', 'js'], category: 'Language', priority: 'important', why: 'It adds interactive behavior to web pages.' },
  { name: 'Flask', aliases: ['flask'], category: 'Framework', priority: 'essential', why: 'It helps build web routes and APIs with Python.' },
  { name: 'SQL', aliases: ['sql', 'mysql', 'postgresql', 'sqlite'], category: 'Database', priority: 'essential', why: 'It is used to store, find, and update application data.' },
  { name: 'Git', aliases: ['git', 'github', 'gitlab'], category: 'Developer tool', priority: 'important', why: 'It tracks code changes and makes teamwork safer.' },
  { name: 'REST APIs', aliases: ['rest api', 'rest apis', 'restful api', 'restful apis'], category: 'Web concepts', priority: 'important', why: 'They let different applications exchange data.' },
  { name: 'React', aliases: ['react', 'react.js', 'reactjs'], category: 'Library', priority: 'important', why: 'It is a popular library for building user interfaces.' },
  { name: 'Node.js', aliases: ['node.js', 'nodejs'], category: 'Runtime', priority: 'important', why: 'It lets JavaScript run on a server.' },
  { name: 'Django', aliases: ['django'], category: 'Framework', priority: 'important', why: 'It is a full-featured Python framework for web applications.' },
  { name: 'TypeScript', aliases: ['typescript'], category: 'Language', priority: 'important', why: 'It adds helpful type checks to JavaScript projects.' },
  { name: 'Docker', aliases: ['docker'], category: 'Developer tool', priority: 'optional', why: 'It packages software so it runs consistently across environments.' },
  { name: 'AWS', aliases: ['aws', 'amazon web services'], category: 'Cloud platform', priority: 'optional', why: 'It provides cloud services for hosting and infrastructure.' },
  { name: 'Excel', aliases: ['excel', 'spreadsheets'], category: 'Productivity tool', priority: 'important', why: 'It is useful for organizing and analyzing tabular data.' },
  { name: 'Java', aliases: ['java'], category: 'Language', priority: 'important', why: 'It is a widely used language for application development.' },
  { name: 'C++', aliases: ['c++'], category: 'Language', priority: 'important', why: 'It is used when performance and low-level control matter.' }
];

const SOFT_SKILL_CATALOG = [
  { name: 'Problem-solving', aliases: ['problem-solving', 'problem solving', 'analytical thinking'], why: 'Break a task into smaller steps and find a practical solution.' },
  { name: 'Communication', aliases: ['communication', 'communicate', 'written communication'], why: 'Share ideas clearly and ask useful questions when you get stuck.' },
  { name: 'Teamwork', aliases: ['teamwork', 'collaboration', 'collaborative'], why: 'Work productively with teammates and respond well to feedback.' },
  { name: 'Willingness to learn', aliases: ['willingness to learn', 'eager to learn', 'quick learner', 'learn new'], why: 'Stay curious, practise unfamiliar skills, and adapt as the role changes.' },
  { name: 'Critical thinking', aliases: ['critical thinking', 'think critically'], why: 'Compare options and make decisions using evidence.' },
  { name: 'Time management', aliases: ['time management', 'manage time', 'meet deadlines'], why: 'Plan your work and make steady progress toward deadlines.' },
  { name: 'Leadership', aliases: ['leadership', 'lead a team', 'leadership skills'], why: 'Take ownership and help a group move toward a shared goal.' },
  { name: 'Adaptability', aliases: ['adaptability', 'adaptable', 'flexibility'], why: 'Adjust calmly when priorities, tools, or requirements change.' }
];

function includesAny(text, values) {
  const source = String(text || '');
  const lower = source.toLowerCase();
  return values.some((value) => {
    const term = String(value).toLowerCase();
    if (/^[a-z0-9]+$/.test(term)) {
      return new RegExp(`(^|[^a-z0-9])${term}([^a-z0-9]|$)`, 'i').test(source);
    }
    return lower.includes(term);
  });
}

function isListedAsOptional(skill, description) {
  const sentences = description.split(/[.!?;\n]+/).map((sentence) => sentence.trim()).filter(Boolean);
  return sentences.some((sentence) => includesAny(sentence, skill.aliases) && /preferred|nice to have|bonus|optional/i.test(sentence));
}

function extractRoleTitle(description) {
  const firstLine = description.split(/\r?\n/).map((line) => line.trim()).find(Boolean) || '';
  const introMatch = description.match(/(?:looking for|seeking|hiring|wanted)\s+(?:an?\s+)?(.+?)(?=\s+(?:with|who|that|to)\b|[.,;\n]|$)/i);
  if (introMatch && introMatch[1]) return cleanTitle(introMatch[1]);
  const titleCandidate = firstLine
    .replace(/^(?:job title|position)\s*:?\s*/i, '')
    .split(/\s+(?:with|who|that|responsible for|to)\b|[.,;!?]/i)[0]
    .trim();
  if (/\b(developer|engineer|designer|analyst|intern|manager|consultant|administrator|specialist|researcher|scientist|architect|technician|associate)\b/i.test(titleCandidate)) {
    return cleanTitle(titleCandidate);
  }
  if (firstLine && firstLine.length <= 38 && !/^(about|responsibilities|requirements|looking for|job description)\b/i.test(firstLine) && !/[.!?]/.test(firstLine)) {
    return cleanTitle(firstLine);
  }
  const titleMatch = description.match(/\b([A-Za-z][A-Za-z /-]{1,50}\b(?:developer|engineer|designer|analyst|intern|manager|consultant|administrator|specialist|researcher|scientist|architect|technician|associate))\b/i);
  if (titleMatch) return cleanTitle(titleMatch[1]);
  return 'Early-career role';
}
function cleanTitle(value) {
  return value.replace(/\s+/g, ' ').replace(/^[\s:,-]+|[\s:,-]+$/g, '').slice(0, 90) || 'Early-career role';
}

function priorityForSkill(skill, description) {
  const catalogEntry = SKILL_CATALOG.find((item) => item.name === skill);
  if (catalogEntry && isListedAsOptional(catalogEntry, description)) return 'optional';
  return skill === 'JavaScript' ? 'important' : (catalogEntry?.priority || 'important');
}

function buildDemoAnalysis(description) {
  const lower = description.toLowerCase();
  const technicalSkills = SKILL_CATALOG
    .filter((skill) => includesAny(description, skill.aliases))
    .map((skill) => ({ ...skill, priority: priorityForSkill(skill.name, description) }));

  const softSkills = SOFT_SKILL_CATALOG
    .filter((skill) => includesAny(description, skill.aliases))
    .map((skill) => ({ name: skill.name, why: skill.why }));

  const jobTitle = extractRoleTitle(description);
  const isInternship = /intern|internship|student|graduate|entry.level|junior/i.test(`${jobTitle} ${description}`);
  const hasPython = technicalSkills.some((skill) => skill.name === 'Python');
  const hasWeb = technicalSkills.some((skill) => ['HTML', 'CSS', 'Flask', 'React', 'REST APIs'].includes(skill.name));
  const responsibilities = [];
  responsibilities.push(`Contribute to small, clearly scoped tasks that support the ${jobTitle.toLowerCase()} team.`);
  if (hasPython) responsibilities.push('Write, test, and improve features using Python.');
  if (technicalSkills.some((skill) => ['Flask', 'Django', 'REST APIs'].includes(skill.name))) responsibilities.push('Help build or maintain web routes and API endpoints.');
  if (technicalSkills.some((skill) => ['SQL'].includes(skill.name))) responsibilities.push('Work with structured data: read it, update it, and check that it is accurate.');
  if (technicalSkills.some((skill) => ['Git'].includes(skill.name))) responsibilities.push('Use version control to share code changes and collaborate with the team.');
  if (responsibilities.length < 3) responsibilities.push('Learn the team’s tools, ask questions, and use feedback to improve your work.');

  const qualifications = [];
  if (/bachelor|degree|diploma|b\.tech|btech|b\.sc|bsc|master|phd|graduate/i.test(description)) {
    qualifications.push('The posting mentions an education or degree requirement; review the exact qualification in the original description.');
  } else {
    qualifications.push('No specific degree or formal qualification was stated in the description.');
  }
  const namedSkills = technicalSkills.slice(0, 3).map((skill) => skill.name).join(', ');
  if (namedSkills) qualifications.push(`The posting asks for familiarity with ${namedSkills}${technicalSkills.length > 3 ? ' and other listed tools' : ''}.`);

  const experienceRequirements = [];
  const yearsMatch = description.match(/\b(?:at least\s+)?(\d+\+?\s*(?:-|to)?\s*\d*\s*years?[^.\n,;]*)/i);
  if (yearsMatch) experienceRequirements.push(yearsMatch[1].trim());
  if (isInternship) experienceRequirements.push('Internship / student-friendly entry level.');
  else if (!yearsMatch) experienceRequirements.push('No number of years of prior experience was specified.');
  if (/preferred|nice to have|bonus/i.test(description)) experienceRequirements.push('Some items are described as preferred rather than mandatory.');

  const learningOrder = technicalSkills
    .slice()
    .sort((a, b) => {
      const order = { essential: 0, important: 1, optional: 2 };
      return order[a.priority] - order[b.priority];
    })
    .map((skill) => skill.name);

  const skillNames = technicalSkills.map((skill) => skill.name);
  const beginnerSkills = skillNames.slice(0, Math.max(2, Math.min(3, skillNames.length)));
  const intermediateSkills = skillNames.slice(beginnerSkills.length, beginnerSkills.length + 3);
  const advancedSkills = skillNames.slice(beginnerSkills.length + intermediateSkills.length);
  const roadmap = [
    {
      stage: 'Beginner', duration: '2–3 weeks', title: 'Build your foundations',
      description: 'Get comfortable with the core ideas and practise them in short sessions.',
      skills: beginnerSkills.length ? beginnerSkills : ['Role fundamentals', 'Reading technical documentation'],
      exercise: hasPython ? 'Write a small Python program, then explain what each part does.' : 'Choose one core skill and make a tiny practice project from scratch.',
      resources: chooseResources(beginnerSkills, 'beginner')
    },
    {
      stage: 'Intermediate', duration: '3–4 weeks', title: 'Connect the pieces',
      description: 'Combine your skills in a small, useful project and practise a real workflow.',
      skills: intermediateSkills.length ? intermediateSkills : ['Combine two core skills', 'Debugging and testing'],
      exercise: hasWeb ? 'Build a simple web app or page that uses your chosen skills together.' : 'Create a small project that solves a real problem and document your steps.',
      resources: chooseResources(intermediateSkills, 'intermediate')
    },
    {
      stage: 'Advanced', duration: '2–3 weeks', title: 'Show what you can do',
      description: 'Polish a portfolio project, explain your choices, and practise working like a teammate.',
      skills: advancedSkills.length ? advancedSkills : ['Project structure', 'Code review', 'Portfolio presentation'],
      exercise: 'Finish one end-to-end project, write a clear README, and ask someone to review it.',
      resources: chooseResources(advancedSkills, 'advanced')
    }
  ];

  return {
    jobTitle,
    experienceLevel: isInternship ? 'Internship · Entry level' : 'Early-career · Level not specified',
    roleSummary: `This role is about using the skills in the posting to help a team deliver useful work. ${isInternship ? 'As an intern, you can expect to learn through smaller tasks, feedback, and gradually taking on more responsibility.' : 'The exact day-to-day work depends on the team and product, so use the responsibilities in the original posting as your guide.'}`,
    dayToDay: hasPython
      ? 'In simple terms: write or update code, check that it works, and work with teammates to turn a requirement into a useful feature.'
      : 'In simple terms: understand a task, use the tools listed in the posting to complete it, and share your work with the team.',
    responsibilities: responsibilities.slice(0, 5),
    technicalSkills,
    softSkills,
    qualifications,
    experienceRequirements,
    learningOrder,
    roadmap
  };
}

function chooseResources(skills, stage) {
  const options = [
    { match: ['Python'], title: 'Python official tutorial', url: 'https://docs.python.org/3/tutorial/' },
    { match: ['HTML', 'CSS', 'JavaScript'], title: 'MDN Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
    { match: ['Flask'], title: 'Flask quickstart', url: 'https://flask.palletsprojects.com/en/stable/quickstart/' },
    { match: ['SQL'], title: 'SQLBolt interactive lessons', url: 'https://sqlbolt.com/' },
    { match: ['Git'], title: 'Pro Git book', url: 'https://git-scm.com/book/en/v2' },
    { match: ['REST APIs'], title: 'MDN: An overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
    { match: ['React'], title: 'React learn', url: 'https://react.dev/learn' },
    { match: ['Node.js'], title: 'Node.js learn', url: 'https://nodejs.org/en/learn' },
    { match: ['Django'], title: 'Django tutorial', url: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/' },
    { match: ['TypeScript'], title: 'TypeScript handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
    { match: ['Docker'], title: 'Docker getting started', url: 'https://docs.docker.com/get-started/' },
    { match: ['AWS'], title: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
    { match: ['Excel'], title: 'Microsoft Excel help and learning', url: 'https://support.microsoft.com/excel' },
    { match: ['Java'], title: 'Dev.java learning resources', url: 'https://dev.java/learn/' }
  ];
  const matches = options.filter((option) => option.match.some((skill) => skills.includes(skill)));
  if (!matches.length) return [{ title: stage === 'beginner' ? 'MDN Learn web development' : 'freeCodeCamp', url: stage === 'beginner' ? 'https://developer.mozilla.org/en-US/docs/Learn_web_development' : 'https://www.freecodecamp.org/learn/' }];
  return matches.slice(0, 2).map(({ title, url }) => ({ title, url }));
}

function parseModelJson(text) {
  const cleaned = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf('{');
    const last = cleaned.lastIndexOf('}');
    if (first >= 0 && last > first) return JSON.parse(cleaned.slice(first, last + 1));
    throw new Error('The AI response was not valid JSON.');
  }
}

function asString(value, fallback = '') {
  return typeof value === 'string' ? value.trim().slice(0, 1200) : fallback;
}

function asStringArray(value, fallback = []) {
  if (!Array.isArray(value)) return fallback;
  return value.map((item) => typeof item === 'string' ? item.trim().slice(0, 500) : '')
    .filter(Boolean).slice(0, 12);
}

function normalizeSkills(value, kind) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 24).map((item) => {
    if (typeof item === 'string') return { name: item.slice(0, 80), category: kind === 'technical' ? 'Skill' : 'People skill', priority: 'important', why: '' };
    if (!item || typeof item !== 'object') return null;
    const priority = ['essential', 'important', 'optional'].includes(String(item.priority || '').toLowerCase())
      ? String(item.priority).toLowerCase() : 'important';
    return {
      name: asString(item.name, 'Skill').slice(0, 80),
      category: asString(item.category, kind === 'technical' ? 'Skill' : 'People skill').slice(0, 60),
      priority,
      why: asString(item.why || item.reason, '').slice(0, 300)
    };
  }).filter((item) => item && item.name);
}

function normalizeRoadmap(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 4).map((item, index) => {
    if (!item || typeof item !== 'object') return null;
    const resources = Array.isArray(item.resources) ? item.resources.slice(0, 3).map((resource) => {
      if (!resource || typeof resource !== 'object') return null;
      const url = asString(resource.url, '');
      if (!/^https?:\/\//i.test(url)) return null;
      return { title: asString(resource.title, 'Free resource').slice(0, 100), url: url.slice(0, 500) };
    }).filter(Boolean) : [];
    return {
      stage: asString(item.stage, ['Beginner', 'Intermediate', 'Advanced'][index] || 'Stage').slice(0, 40),
      duration: asString(item.duration, 'Flexible pace').slice(0, 60),
      title: asString(item.title, 'Build your skills').slice(0, 100),
      description: asString(item.description, '').slice(0, 500),
      skills: asStringArray(item.skills, []).slice(0, 8),
      exercise: asString(item.exercise, '').slice(0, 500),
      resources
    };
  }).filter(Boolean);
}

function normalizeAnalysis(raw, description) {
  if (!raw || typeof raw !== 'object') throw new Error('The AI response was empty.');
  const fallback = buildDemoAnalysis(description);
  const technicalSkills = normalizeSkills(raw.technicalSkills, 'technical');
  const softSkills = normalizeSkills(raw.softSkills, 'soft');
  const roadmap = normalizeRoadmap(raw.roadmap);
  return {
    jobTitle: asString(raw.jobTitle || raw.roleTitle || raw.title, fallback.jobTitle).slice(0, 100),
    experienceLevel: asString(raw.experienceLevel || raw.roleLevel, fallback.experienceLevel).slice(0, 100),
    roleSummary: asString(raw.roleSummary || raw.simpleExplanation || raw.roleExplanation, fallback.roleSummary),
    dayToDay: asString(raw.dayToDay || raw.whatYouWillDo, fallback.dayToDay),
    responsibilities: asStringArray(raw.responsibilities, fallback.responsibilities),
    technicalSkills: technicalSkills.length ? technicalSkills : fallback.technicalSkills,
    softSkills: softSkills.length ? softSkills : fallback.softSkills,
    qualifications: asStringArray(raw.qualifications, fallback.qualifications),
    experienceRequirements: asStringArray(raw.experienceRequirements || raw.experience, fallback.experienceRequirements),
    learningOrder: asStringArray(raw.learningOrder || raw.recommendedOrder, fallback.learningOrder),
    roadmap: roadmap.length ? roadmap : fallback.roadmap
  };
}

async function analyzeWithGemini(description) {
  const prompt = `You are a patient career coach helping a beginner student understand a job posting. Analyze only the job description below. Use plain, encouraging English. Do not invent qualifications, years of experience, or requirements that are not stated; explicitly say when something is not specified. Distinguish mandatory skills from preferred/optional ones. Learning resources must be free, reputable links and should be relevant; if you are unsure of a URL, leave resources empty. Return ONLY a JSON object (no markdown) with this exact shape:\n{\n  "jobTitle": "string",\n  "experienceLevel": "string",\n  "roleSummary": "2-4 simple sentences",\n  "dayToDay": "one plain-English explanation",\n  "responsibilities": ["string"],\n  "technicalSkills": [{"name":"string","category":"language/framework/tool/platform/qualification","priority":"essential|important|optional","why":"string"}],\n  "softSkills": [{"name":"string","why":"string"}],\n  "qualifications": ["string"],\n  "experienceRequirements": ["string"],\n  "learningOrder": ["skill name"],\n  "roadmap": [{"stage":"Beginner|Intermediate|Advanced","duration":"estimated time","title":"short title","description":"string","skills":["string"],"exercise":"practical exercise","resources":[{"title":"string","url":"https://..."}]}]\n}\nInclude all three roadmap stages. Keep the roadmap realistic for a beginner. Limit lists to 5-8 clear items.\n\nJOB DESCRIPTION:\n---\n${description}\n---`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.25 }
    }),
    signal: AbortSignal.timeout(30000)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = payload?.error?.message || `Gemini returned HTTP ${response.status}.`;
    throw new Error(detail.slice(0, 400));
  }
  const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('\n');
  if (!text) throw new Error('Gemini did not return an analysis.');
  return normalizeAnalysis(parseModelJson(text), description);
}

async function handleAnalyze(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    return sendJson(res, 400, { error: error.message || 'Invalid request.' });
  }
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  if (!description) return sendJson(res, 400, { error: 'Paste a job description before analyzing it.' });
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    return sendJson(res, 413, { error: `Please keep the description under ${MAX_DESCRIPTION_LENGTH.toLocaleString()} characters.` });
  }

  if (!GEMINI_API_KEY) {
    return sendJson(res, 503, {
      error: 'Gemini is not configured on this server. Set GEMINI_API_KEY before analyzing job descriptions.'
    });
  }

  try {
    const analysis = await analyzeWithGemini(description);
    return sendJson(res, 200, { analysis, mode: 'gemini', note: 'Generated with Gemini. Check the original posting for final requirements.' });
  } catch (error) {
    console.warn(`[Gemini error] ${error.message}`);
    return sendJson(res, 502, {
      error: 'Gemini could not complete this request. Please try again later.'
    });
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function serveStatic(req, res, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400);
    return res.end('Bad path');
  }
  if (decoded === '/') decoded = '/index.html';
  const filePath = path.resolve(PUBLIC_DIR, `.${decoded}`);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`) && filePath !== path.join(PUBLIC_DIR, 'index.html')) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end(error.code === 'ENOENT' ? 'Not found' : 'Unable to read file');
    }
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' && requestUrl.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, aiConfigured: Boolean(GEMINI_API_KEY), mode: GEMINI_API_KEY ? 'gemini' : 'configuration-required' });
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/analyze') {
    return handleAnalyze(req, res);
  }
  if (req.method === 'GET' || req.method === 'HEAD') {
    if (req.method === 'HEAD') {
      const file = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
      const filePath = path.resolve(PUBLIC_DIR, `.${file}`);
      if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
        res.writeHead(403);
        return res.end();
      }
      return fs.access(filePath, fs.constants.R_OK, (error) => {
        res.writeHead(error ? 404 : 200);
        res.end();
      });
    }
    return serveStatic(req, res, requestUrl.pathname);
  }
  sendJson(res, 405, { error: 'Method not allowed.' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Job Skill Decoder is running on http://0.0.0.0:${PORT}`);
  console.log(`Analysis mode: ${GEMINI_API_KEY ? `Gemini (${GEMINI_MODEL})` : 'Gemini not configured'}`);
});
