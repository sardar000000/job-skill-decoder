'use strict';

const SAMPLE_DESCRIPTION = 'Looking for a Python Developer Intern with knowledge of Python, HTML, CSS, JavaScript, Flask, SQL, and Git. Candidates should have problem-solving abilities, communication skills, teamwork, and willingness to learn. Basic knowledge of REST APIs is preferred.';
const STORAGE = {
  completed: 'jsd.completedSkills.v1',
  saved: 'jsd.savedAnalyses.v1'
};

const SAMPLE_ANALYSIS = {
  jobTitle: 'Python Developer Intern',
  experienceLevel: 'Internship · Entry level',
  roleSummary: 'You’ll help a software team build and maintain web apps using Python and related web technologies. As an intern, you’ll start with smaller tasks, learn the team’s workflow, and gradually contribute to APIs and databases.',
  dayToDay: 'Think of it as turning a feature idea into working code: write Python, connect it to data, test it, and collaborate with your team.',
  responsibilities: [
    'Write and improve small features using Python.',
    'Help build web routes and REST API endpoints with Flask.',
    'Read and update data in SQL databases.',
    'Use Git to share code changes and learn from feedback.'
  ],
  technicalSkills: [
    { name: 'Python', category: 'Programming language', priority: 'essential', why: 'The main language for writing the application logic.' },
    { name: 'HTML', category: 'Web fundamentals', priority: 'essential', why: 'Gives web pages their structure and content.' },
    { name: 'CSS', category: 'Web fundamentals', priority: 'essential', why: 'Controls how web pages look and adapt to different screens.' },
    { name: 'JavaScript', category: 'Programming language', priority: 'important', why: 'Adds interactive behavior to web pages.' },
    { name: 'Flask', category: 'Python framework', priority: 'essential', why: 'Helps create web routes and APIs with Python.' },
    { name: 'SQL', category: 'Database language', priority: 'essential', why: 'Lets an application store, find, and update information.' },
    { name: 'Git', category: 'Developer tool', priority: 'important', why: 'Tracks code changes and makes teamwork safer.' },
    { name: 'REST APIs', category: 'Web concepts', priority: 'optional', why: 'Useful for connecting your app to other services; this posting calls it preferred.' }
  ],
  softSkills: [
    { name: 'Problem-solving', category: 'Thinking skill', why: 'Break a task into smaller steps and find a practical solution.' },
    { name: 'Communication', category: 'People skill', why: 'Explain your ideas clearly and ask questions when you need help.' },
    { name: 'Teamwork', category: 'People skill', why: 'Work with teammates and use feedback to improve.' },
    { name: 'Willingness to learn', category: 'Growth mindset', why: 'Stay curious and build confidence with unfamiliar tools.' }
  ],
  qualifications: [
    'The posting does not name a specific degree or formal qualification.',
    'It asks for knowledge of the listed web and programming tools.'
  ],
  experienceRequirements: [
    'Internship / student-friendly entry level.',
    'No number of years of prior experience is specified.',
    'REST APIs are preferred, so they are a useful extra rather than the first thing to learn.'
  ],
  learningOrder: [
    'Python fundamentals',
    'HTML & CSS basics',
    'JavaScript basics',
    'SQL and data',
    'Git and collaboration',
    'Flask + REST APIs',
    'Build one complete project'
  ],
  roadmap: [
    {
      stage: 'Beginner', duration: '2–3 weeks', title: 'Build your foundations',
      description: 'Get comfortable with the core ideas. Practise a little each day; you do not need to master everything first.',
      skills: ['Python', 'HTML', 'CSS'],
      exercise: 'Write a small Python program, then make a simple web page that introduces it.',
      resources: [
        { title: 'Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
        { title: 'MDN: Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }
      ]
    },
    {
      stage: 'Intermediate', duration: '3–4 weeks', title: 'Connect the pieces',
      description: 'Combine front-end skills with data and learn a simple team workflow.',
      skills: ['JavaScript', 'SQL', 'Git'],
      exercise: 'Build a small page that saves and displays a list of tasks or ideas.',
      resources: [
        { title: 'MDN JavaScript guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
        { title: 'SQLBolt lessons', url: 'https://sqlbolt.com/' },
        { title: 'Pro Git book', url: 'https://git-scm.com/book/en/v2' }
      ]
    },
    {
      stage: 'Advanced', duration: '2–3 weeks', title: 'Build something real',
      description: 'Bring your skills together in one small, end-to-end app and make it portfolio-ready.',
      skills: ['Flask', 'REST APIs', 'Project building'],
      exercise: 'Create a Flask app with one API route, store a little data, and write a clear README.',
      resources: [
        { title: 'Flask quickstart', url: 'https://flask.palletsprojects.com/en/stable/quickstart/' },
        { title: 'MDN: HTTP overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' }
      ]
    }
  ]
};

const LOCAL_SKILLS = [
  { name: 'Python', aliases: ['python'], category: 'Language', priority: 'essential', why: 'It is used to write the application logic.' },
  { name: 'HTML', aliases: ['html', 'html5'], category: 'Web fundamentals', priority: 'essential', why: 'It gives web pages their structure.' },
  { name: 'CSS', aliases: ['css', 'css3'], category: 'Web fundamentals', priority: 'essential', why: 'It styles web pages and controls their layout.' },
  { name: 'JavaScript', aliases: ['javascript', 'js'], category: 'Language', priority: 'important', why: 'It adds interactive behavior to web pages.' },
  { name: 'Flask', aliases: ['flask'], category: 'Framework', priority: 'essential', why: 'It helps create web routes and APIs with Python.' },
  { name: 'SQL', aliases: ['sql', 'mysql', 'postgresql', 'sqlite'], category: 'Database', priority: 'essential', why: 'It is used to work with structured data.' },
  { name: 'Git', aliases: ['git', 'github', 'gitlab'], category: 'Developer tool', priority: 'important', why: 'It tracks changes and makes collaboration easier.' },
  { name: 'REST APIs', aliases: ['rest api', 'rest apis', 'restful api', 'restful apis'], category: 'Web concepts', priority: 'important', why: 'They let different applications exchange information.' },
  { name: 'React', aliases: ['react', 'react.js', 'reactjs'], category: 'Library', priority: 'important', why: 'It is a popular way to build user interfaces.' },
  { name: 'Node.js', aliases: ['node.js', 'nodejs'], category: 'Runtime', priority: 'important', why: 'It lets JavaScript run on a server.' },
  { name: 'Django', aliases: ['django'], category: 'Framework', priority: 'important', why: 'It is a full-featured Python framework for web applications.' },
  { name: 'TypeScript', aliases: ['typescript'], category: 'Language', priority: 'important', why: 'It adds type checks to JavaScript projects.' },
  { name: 'Docker', aliases: ['docker'], category: 'Developer tool', priority: 'optional', why: 'It packages software so it runs consistently across environments.' },
  { name: 'AWS', aliases: ['aws', 'amazon web services'], category: 'Cloud platform', priority: 'optional', why: 'It provides cloud services for hosting and infrastructure.' },
  { name: 'Excel', aliases: ['excel', 'spreadsheets'], category: 'Productivity tool', priority: 'important', why: 'It helps organize and analyze tabular data.' },
  { name: 'Java', aliases: ['java'], category: 'Language', priority: 'important', why: 'It is widely used to build applications.' },
  { name: 'C++', aliases: ['c++'], category: 'Language', priority: 'important', why: 'It is used when performance and low-level control matter.' }
];

const LOCAL_SOFT_SKILLS = [
  { name: 'Problem-solving', aliases: ['problem-solving', 'problem solving', 'analytical thinking'], why: 'Break a task into smaller steps and find a practical solution.' },
  { name: 'Communication', aliases: ['communication', 'communicate', 'written communication'], why: 'Share ideas clearly and ask useful questions.' },
  { name: 'Teamwork', aliases: ['teamwork', 'collaboration', 'collaborative'], why: 'Work productively with teammates and respond to feedback.' },
  { name: 'Willingness to learn', aliases: ['willingness to learn', 'eager to learn', 'quick learner', 'learn new'], why: 'Stay curious, practise unfamiliar skills, and adapt.' },
  { name: 'Critical thinking', aliases: ['critical thinking', 'think critically'], why: 'Compare options and make decisions using evidence.' },
  { name: 'Time management', aliases: ['time management', 'manage time', 'meet deadlines'], why: 'Plan your work and make steady progress toward deadlines.' },
  { name: 'Leadership', aliases: ['leadership', 'lead a team', 'leadership skills'], why: 'Take ownership and help a group move toward a shared goal.' },
  { name: 'Adaptability', aliases: ['adaptability', 'adaptable', 'flexibility'], why: 'Adjust calmly when requirements or priorities change.' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const jobDescription = $('#jobDescription');
const analyzeForm = $('#analyzeForm');
const resultsContent = $('#resultsContent');
const validationMessage = $('#validationMessage');
const analysisNote = $('#analysisNote');
const analyzeButton = $('#analyzeButton');
const analyzerCard = $('.analyzer-card');
const toast = $('#toast');
const toastMessage = $('#toastMessage');
const savedModal = $('#savedModal');

let currentAnalysis = SAMPLE_ANALYSIS;
let currentAnalysisDescription = SAMPLE_DESCRIPTION;
let currentMode = 'sample';
let toastTimer = null;
let sectionObserver = null;

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function safeExternalUrl(value) {
  try {
    const url = new URL(String(value));
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast('Browser storage is unavailable.');
    return false;
  }
}

function normalizeKey(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function matchesTerm(text, term) {
  if (/^[a-z0-9]+$/i.test(term)) return new RegExp(`(^|[^a-z0-9])${term}([^a-z0-9]|$)`, 'i').test(text);
  return text.toLowerCase().includes(term.toLowerCase());
}

function includesAny(text, terms) {
  return terms.some((term) => matchesTerm(text, term));
}

function isListedAsOptional(skill, description) {
  const sentences = description.split(/[.!?;\n]+/).map((sentence) => sentence.trim()).filter(Boolean);
  return sentences.some((sentence) => includesAny(sentence, skill.aliases) && /preferred|nice to have|bonus|optional/i.test(sentence));
}

function cleanTitle(value) {
  return String(value || '').replace(/\s+/g, ' ').replace(/^[\s:,-]+|[\s:,-]+$/g, '').slice(0, 90) || 'Early-career role';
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
function localDemoAnalysis(description) {
  const technicalSkills = LOCAL_SKILLS.filter((skill) => includesAny(description, skill.aliases)).map((skill) => ({
    ...skill,
    priority: isListedAsOptional(skill, description) ? 'optional' : skill.priority
  }));
  const softSkills = LOCAL_SOFT_SKILLS.filter((skill) => includesAny(description, skill.aliases));
  const title = extractRoleTitle(description);
  const isIntern = /intern|internship|student|graduate|entry.level|junior/i.test(`${title} ${description}`);
  const responsibilities = [`Contribute to small, clearly scoped tasks that support the ${title.toLowerCase()} team.`];
  if (technicalSkills.some((skill) => skill.name === 'Python')) responsibilities.push('Write, test, and improve features using Python.');
  if (technicalSkills.some((skill) => ['Flask', 'Django', 'REST APIs'].includes(skill.name))) responsibilities.push('Help build or maintain web routes and API endpoints.');
  if (technicalSkills.some((skill) => skill.name === 'SQL')) responsibilities.push('Work with structured data: read it, update it, and check that it is accurate.');
  if (technicalSkills.some((skill) => skill.name === 'Git')) responsibilities.push('Use version control to share code changes and collaborate with the team.');
  if (responsibilities.length < 3) responsibilities.push('Learn the team’s tools, ask questions, and use feedback to improve your work.');

  const qualifications = /bachelor|degree|diploma|b\.tech|btech|b\.sc|bsc|master|phd|graduate/i.test(description)
    ? ['The description mentions an education requirement; check the original wording for the exact qualification.']
    : ['No specific degree or formal qualification was stated in the description.'];
  if (technicalSkills.length) qualifications.push(`The posting asks for familiarity with ${technicalSkills.slice(0, 3).map((item) => item.name).join(', ')}${technicalSkills.length > 3 ? ' and other listed tools' : ''}.`);
  const years = description.match(/\b(?:at least\s+)?(\d+\+?\s*(?:-|to)?\s*\d*\s*years?[^.\n,;]*)/i);
  const experienceRequirements = [];
  if (years) experienceRequirements.push(years[1].trim());
  if (isIntern) experienceRequirements.push('Internship / student-friendly entry level.');
  else if (!years) experienceRequirements.push('No number of years of prior experience was specified.');
  if (/preferred|nice to have|bonus/i.test(description)) experienceRequirements.push('Some items are described as preferred rather than mandatory.');

  const names = technicalSkills.map((skill) => skill.name);
  const beginner = names.slice(0, Math.max(2, Math.min(3, names.length)));
  const intermediate = names.slice(beginner.length, beginner.length + 3);
  const advanced = names.slice(beginner.length + intermediate.length);
  const resourceMap = {
    Python: ['Python official tutorial', 'https://docs.python.org/3/tutorial/'],
    HTML: ['MDN Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    CSS: ['MDN Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    JavaScript: ['MDN JavaScript guide', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide'],
    Flask: ['Flask quickstart', 'https://flask.palletsprojects.com/en/stable/quickstart/'],
    SQL: ['SQLBolt lessons', 'https://sqlbolt.com/'],
    Git: ['Pro Git book', 'https://git-scm.com/book/en/v2'],
    'REST APIs': ['MDN: HTTP overview', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview'],
    React: ['React learn', 'https://react.dev/learn'],
    'Node.js': ['Node.js learn', 'https://nodejs.org/en/learn'],
    Django: ['Django tutorial', 'https://docs.djangoproject.com/en/stable/intro/tutorial01/'],
    TypeScript: ['TypeScript handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html']
  };
  const resourcesFor = (skills, fallback) => {
    const resources = [];
    for (const skill of skills) {
      if (resourceMap[skill] && !resources.some((item) => item.url === resourceMap[skill][1])) {
        resources.push({ title: resourceMap[skill][0], url: resourceMap[skill][1] });
      }
      if (resources.length === 2) break;
    }
    return resources.length ? resources : [{ title: 'MDN Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }];
  };
  const hasPython = names.includes('Python');
  const hasWeb = ['HTML', 'CSS', 'Flask', 'React', 'REST APIs'].some((skill) => names.includes(skill));
  return {
    jobTitle: title,
    experienceLevel: isIntern ? 'Internship · Entry level' : 'Early-career · Level not specified',
    roleSummary: `This role is about using the skills in the posting to help a team deliver useful work. ${isIntern ? 'As an intern, you can expect to learn through smaller tasks, feedback, and gradually taking on more responsibility.' : 'The exact day-to-day work depends on the team and product, so use the original posting as your guide.'}`,
    dayToDay: hasPython ? 'In simple terms: write or update code, check that it works, and work with teammates to turn a requirement into a useful feature.' : 'In simple terms: understand a task, use the tools in the posting to complete it, and share your work with the team.',
    responsibilities: responsibilities.slice(0, 5),
    technicalSkills,
    softSkills,
    qualifications,
    experienceRequirements,
    learningOrder: technicalSkills.map((skill) => skill.name),
    roadmap: [
      { stage: 'Beginner', duration: '2–3 weeks', title: 'Build your foundations', description: 'Get comfortable with the core ideas and practise them in short sessions.', skills: beginner.length ? beginner : ['Role fundamentals', 'Technical reading'], exercise: hasPython ? 'Write a small Python program, then explain what each part does.' : 'Pick one core skill and make a tiny practice project from scratch.', resources: resourcesFor(beginner, 'beginner') },
      { stage: 'Intermediate', duration: '3–4 weeks', title: 'Connect the pieces', description: 'Combine your skills in a small, useful project and practise a real workflow.', skills: intermediate.length ? intermediate : ['Combine two core skills', 'Debugging and testing'], exercise: hasWeb ? 'Build a simple web app or page that uses your chosen skills together.' : 'Create a small project that solves a real problem and document your steps.', resources: resourcesFor(intermediate, 'intermediate') },
      { stage: 'Advanced', duration: '2–3 weeks', title: 'Show what you can do', description: 'Polish a portfolio project, explain your choices, and practise working like a teammate.', skills: advanced.length ? advanced : ['Project structure', 'Code review', 'Portfolio presentation'], exercise: 'Finish one end-to-end project, write a clear README, and ask someone to review it.', resources: resourcesFor(advanced, 'advanced') }
    ]
  };
}

function normalizeSkillItems(items, type) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 24).map((item) => {
    if (typeof item === 'string') return { name: item.slice(0, 80), category: type === 'technical' ? 'Skill' : 'People skill', priority: 'important', why: '' };
    if (!item || typeof item !== 'object') return null;
    const priority = ['essential', 'important', 'optional'].includes(String(item.priority || '').toLowerCase()) ? String(item.priority).toLowerCase() : 'important';
    return { name: String(item.name || 'Skill').slice(0, 80), category: String(item.category || (type === 'technical' ? 'Skill' : 'People skill')).slice(0, 60), priority, why: String(item.why || item.reason || '').slice(0, 300) };
  }).filter((item) => item && item.name);
}

function normalizeClientAnalysis(data) {
  const source = data && typeof data === 'object' ? data : {};
  const normalizeStrings = (value) => Array.isArray(value) ? value.filter((item) => typeof item === 'string' && item.trim()).slice(0, 12) : [];
  const roadmap = Array.isArray(source.roadmap) ? source.roadmap.slice(0, 4).map((stage, index) => ({
    stage: String(stage.stage || ['Beginner', 'Intermediate', 'Advanced'][index] || 'Stage').slice(0, 40),
    duration: String(stage.duration || 'Flexible pace').slice(0, 60),
    title: String(stage.title || 'Build your skills').slice(0, 100),
    description: String(stage.description || '').slice(0, 500),
    skills: normalizeStrings(stage.skills).slice(0, 8),
    exercise: String(stage.exercise || '').slice(0, 500),
    resources: Array.isArray(stage.resources) ? stage.resources.slice(0, 3).filter(Boolean).map((resource) => ({ title: String(resource.title || 'Free resource').slice(0, 100), url: safeExternalUrl(resource.url) })).filter((resource) => resource.url) : []
  })) : [];
  return {
    jobTitle: String(source.jobTitle || source.roleTitle || source.title || 'Early-career role').slice(0, 100),
    experienceLevel: String(source.experienceLevel || source.roleLevel || 'Level not specified').slice(0, 100),
    roleSummary: String(source.roleSummary || source.simpleExplanation || 'This role uses the listed skills to help a team deliver useful work.'),
    dayToDay: String(source.dayToDay || source.whatYouWillDo || 'Understand a task, use the tools in the posting to complete it, and share your work with the team.'),
    responsibilities: normalizeStrings(source.responsibilities),
    technicalSkills: normalizeSkillItems(source.technicalSkills, 'technical'),
    softSkills: normalizeSkillItems(source.softSkills, 'soft'),
    qualifications: normalizeStrings(source.qualifications),
    experienceRequirements: normalizeStrings(source.experienceRequirements || source.experience),
    learningOrder: normalizeStrings(source.learningOrder || source.recommendedOrder),
    roadmap
  };
}

function priorityText(priority) {
  return ['essential', 'important', 'optional'].includes(priority) ? priority : 'important';
}

function skillInitial(name) {
  const value = String(name || '').trim();
  const known = { JavaScript: 'JS', TypeScript: 'TS', 'REST APIs': 'API', 'Node.js': 'N', Python: 'Py', Flask: 'Fl', React: 'R', Docker: 'D', AWS: 'A', 'C++': 'C+' };
  return known[value] || value.slice(0, 2).toUpperCase();
}

function renderTechnicalSkill(skill, index) {
  const why = skill.why ? `<div class="skill-category">${escapeHTML(skill.category)} · ${escapeHTML(skill.why)}</div>` : `<div class="skill-category">${escapeHTML(skill.category)}</div>`;
  return `<div class="skill-card"><span class="skill-initial color-${index % 5}">${escapeHTML(skillInitial(skill.name))}</span><div class="skill-main"><div class="skill-name" title="${escapeHTML(skill.name)}">${escapeHTML(skill.name)}</div>${why}</div><span class="priority-pill ${escapeHTML(priorityText(skill.priority))}">${escapeHTML(priorityText(skill.priority))}</span></div>`;
}

function renderResultCardHeading(iconClass, icon, title, subtitle, count) {
  return `<div class="result-card-heading"><div class="card-title-line"><span class="card-heading-icon ${iconClass || ''}">${icon}</span><div><h3>${escapeHTML(title)}</h3>${subtitle ? `<p class="result-card-subtitle">${escapeHTML(subtitle)}</p>` : ''}</div></div>${count !== undefined ? `<span class="count-chip">${escapeHTML(count)}</span>` : ''}</div>`;
}

function buildChecklist(analysis) {
  const seen = new Set();
  const items = [];
  for (const skill of analysis.technicalSkills) {
    const key = normalizeKey(skill.name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push({ key, name: skill.name, type: skill.category || 'Technical skill', priority: skill.priority || 'important' });
  }
  for (const skill of analysis.softSkills) {
    const key = normalizeKey(skill.name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push({ key, name: skill.name, type: skill.category || 'People skill', priority: 'important' });
  }
  return items;
}

function renderAnalysis(input) {
  currentAnalysis = normalizeClientAnalysis(input);
  const analysis = currentAnalysis;
  const tech = analysis.technicalSkills;
  const soft = analysis.softSkills;
  const responsibilities = analysis.responsibilities;
  const qualifications = analysis.qualifications;
  const experience = analysis.experienceRequirements;
  const learningOrder = analysis.learningOrder.length ? analysis.learningOrder : tech.map((skill) => skill.name);
  const checklist = buildChecklist(analysis);
  const savedCompleted = new Set(readStorage(STORAGE.completed, []));

  const responsibilityMarkup = responsibilities.length
    ? responsibilities.slice(0, 6).map((item, index) => `<li><span class="list-index">${String(index + 1).padStart(2, '0')}</span><span>${escapeHTML(item)}</span></li>`).join('')
    : '<li class="empty-copy">No responsibilities were listed in the description.</li>';
  const techMarkup = tech.length
    ? tech.map(renderTechnicalSkill).join('')
    : '<div class="checklist-empty">No technical skills were detected. Try adding the full job description.</div>';
  const orderMarkup = learningOrder.length
    ? learningOrder.slice(0, 7).map((item, index) => `<li><span class="order-number">${String(index + 1).padStart(2, '0')}</span><span>${escapeHTML(item)}</span></li>`).join('')
    : '<li class="empty-copy">No learning order found yet.</li>';
  const softMarkup = soft.length
    ? soft.slice(0, 8).map((item) => `<li class="soft-skill-item"><span class="soft-skill-symbol">✦</span><div><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.why || 'A useful people skill for working well with others.')}</small></div></li>`).join('')
    : '<li class="empty-copy">No soft skills were explicitly named. Look for teamwork, communication, or problem-solving in the posting.</li>';
  const qualificationMarkup = qualifications.length
    ? qualifications.map((item) => `<li><span class="requirement-icon">✓</span><span>${escapeHTML(item)}</span></li>`).join('')
    : '<li class="empty-copy">No formal qualifications were identified.</li>';
  const experienceMarkup = experience.length
    ? experience.map((item) => `<li><span class="requirement-icon experience">↗</span><span>${escapeHTML(item)}</span></li>`).join('')
    : '<li class="empty-copy">No experience requirements were specified.</li>';

  const roadmapMarkup = analysis.roadmap.length
    ? analysis.roadmap.map((stage, index) => {
      const stageClass = ['beginner', 'intermediate', 'advanced'][index] || 'beginner';
      const skills = (stage.skills || []).slice(0, 6).map((item) => `<span class="roadmap-skill">${escapeHTML(item)}</span>`).join('');
      const resources = (stage.resources || []).map((resource) => {
        const url = safeExternalUrl(resource.url);
        return url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(resource.title)} <span>↗</span></a>` : '';
      }).join('');
      return `<article class="roadmap-card ${stageClass}"><div class="roadmap-top"><div class="stage-label"><span class="stage-dot">0${index + 1}</span>${escapeHTML(stage.stage)}</div><span class="duration-chip">${escapeHTML(stage.duration)}</span></div><h4>${escapeHTML(stage.title)}</h4><p class="roadmap-description">${escapeHTML(stage.description)}</p><div class="roadmap-skills">${skills || '<span class="roadmap-skill">Core foundations</span>'}</div><div class="exercise-box"><div class="exercise-label"><span>✦</span> TRY THIS</div><p>${escapeHTML(stage.exercise || 'Build a small practice project using one skill from this stage.')}</p></div>${resources ? `<div class="resource-links">${resources}</div>` : ''}</article>`;
    }).join('')
    : '<article class="roadmap-card beginner"><div class="roadmap-top"><div class="stage-label"><span class="stage-dot">01</span>Beginner</div><span class="duration-chip">Flexible pace</span></div><h4>Start with one core skill</h4><p class="roadmap-description">Choose one skill from the posting and practise it in small, regular sessions.</p><div class="roadmap-skills"><span class="roadmap-skill">Foundations</span></div><div class="exercise-box"><div class="exercise-label"><span>✦</span> TRY THIS</div><p>Make a tiny project that helps you use the skill in context.</p></div></article>';

  const checklistMarkup = checklist.length
    ? checklist.map((item) => `<label class="checklist-item ${savedCompleted.has(item.key) ? 'is-complete' : ''}"><input class="skill-checkbox" type="checkbox" data-skill-key="${escapeHTML(item.key)}" ${savedCompleted.has(item.key) ? 'checked' : ''}><span class="checkmark"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8 3 3 6-6"/></svg></span><span class="checklist-copy"><span class="checklist-name">${escapeHTML(item.name)}</span><span class="checklist-type">${escapeHTML(item.type)}</span></span></label>`).join('')
    : '<div class="checklist-empty">No skills to track yet — add a job description with a few requirements.</div>';

  const roleIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7.5h14v12H5zM8 7.5V5h8v2.5M9 12h6M9 15h3"/></svg>';
  const responsibilitiesIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h12v15H6zM9 9h6M9 12h6M9 15h4"/><path d="m4 7 2-2m12 0 2 2"/></svg>';
  const skillsIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></svg>';
  const peopleIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M17 7a3 3 0 0 1 0 6m1.5 2a5 5 0 0 1 2 4"/></svg>';
  const qualificationsIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 7l8 4 8-4-8-4Z"/><path d="M7 9v5c2.8 2.5 7.2 2.5 10 0V9M20 7v6"/></svg>';
  const roadmapIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h16M7 15l4-4 3 2 5-6"/></svg>';
  const checklistIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h12v15H6z"/><path d="m9 11 2 2 4-4M9 16h6"/></svg>';

  resultsContent.innerHTML = `
    <div class="result-grid-two">
      <article class="result-card role-card">
        <div class="role-top"><span class="role-mark">${roleIcon}</span><div class="role-title-wrap"><p class="role-kicker">ROLE SNAPSHOT</p><h3 class="role-title">${escapeHTML(analysis.jobTitle)}</h3></div><span class="level-pill">${escapeHTML(analysis.experienceLevel)}</span></div>
        <p class="role-summary">${escapeHTML(analysis.roleSummary)}</p>
        <div class="role-dayto"><span class="role-dayto-icon">✦</span><div class="role-dayto-copy"><strong>In plain English</strong>${escapeHTML(analysis.dayToDay)}</div></div>
      </article>
      <article class="result-card">
        ${renderResultCardHeading('', responsibilitiesIcon, 'What you’ll actually do', 'The work behind the job title')}
        <ul class="responsibility-list">${responsibilityMarkup}</ul>
      </article>
    </div>

    <article class="result-card skills-card">
      ${renderResultCardHeading('', skillsIcon, 'Technical skills', 'What the posting is asking you to know', `${tech.length} found`)}
      <div class="skills-layout"><div class="skill-list-grid">${techMarkup}</div><aside class="learn-first"><div class="learn-first-head"><span>↗</span> A good order to learn</div><ol class="learning-order">${orderMarkup}</ol><div class="priority-legend"><span class="legend-item"><i class="legend-dot"></i>Essential</span><span class="legend-item"><i class="legend-dot important"></i>Important</span><span class="legend-item"><i class="legend-dot optional"></i>Optional</span></div></aside></div>
    </article>

    <div class="result-grid-two">
      <article class="result-card soft-skills-card">
        ${renderResultCardHeading('purple', peopleIcon, 'People skills', 'How you work with others', `${soft.length} found`)}
        <ul class="soft-skill-list">${softMarkup}</ul>
      </article>
      <article class="result-card">
        ${renderResultCardHeading('mint', qualificationsIcon, 'Qualifications & experience', 'What is — and isn’t — stated')}
        <div class="requirement-group"><p class="role-kicker">QUALIFICATIONS</p><ul class="requirement-list">${qualificationMarkup}</ul></div>
        <div class="requirement-group" style="margin-top:13px"><p class="role-kicker">EXPERIENCE</p><ul class="requirement-list">${experienceMarkup}</ul></div>
      </article>
    </div>

    <section class="roadmap-section" id="roadmap">
      <div class="roadmap-header"><div><div class="eyebrow section-eyebrow">03 <span class="eyebrow-divider">/</span> YOUR LEARNING PATH</div><h3>A roadmap that starts where you are.</h3><p>Estimates are flexible — use them as a guide, not a deadline.</p></div><div class="pace-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg> Learn at your own pace</div></div>
      <div class="roadmap-grid">${roadmapMarkup}</div>
    </section>

    <section class="progress-section" id="progress">
      <article class="result-card progress-card">
        <div class="progress-card-header"><div><h3>Make progress your own.</h3><p>Check off a skill when you feel ready. Your progress is saved on this device.</p></div><span class="progress-saving"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v17l-7-4-7 4z"/></svg> AUTO-SAVED HERE</span></div>
        <div class="progress-layout"><div class="progress-summary"><div class="progress-ring" id="progressRing"><div class="progress-ring-inner"><strong id="progressPercent">0%</strong><span>complete</span></div></div><div class="progress-summary-copy"><strong id="completedCount">0 of ${checklist.length} skills</strong><small id="progressMessage">Every small step adds up.</small><div class="progress-mini-bar"><span id="progressBar"></span></div></div></div><div class="checklist-wrap"><div class="checklist-header"><strong>Your skill checklist</strong><span id="checklistStatus">${checklist.length} skills to explore</span></div><div class="checklist-grid">${checklistMarkup}</div></div></div>
      </article>
    </section>`;

  $('#skillCount').textContent = String(tech.length).padStart(2, '0');
  $('#softCount').textContent = String(soft.length).padStart(2, '0');
  bindChecklistEvents();
  updateProgressUI();
  watchSections();
}

function getCompletedSkills() {
  const saved = readStorage(STORAGE.completed, []);
  return new Set(Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : []);
}

function bindChecklistEvents() {
  $$('.skill-checkbox', resultsContent).forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const item = checkbox.closest('.checklist-item');
      if (checkbox.checked) item?.classList.add('is-complete');
      else item?.classList.remove('is-complete');
      const completed = getCompletedSkills();
      if (checkbox.checked) completed.add(checkbox.dataset.skillKey);
      else completed.delete(checkbox.dataset.skillKey);
      writeStorage(STORAGE.completed, Array.from(completed));
      updateProgressUI();
      if (checkbox.checked) showToast(`${checkbox.closest('.checklist-item')?.querySelector('.checklist-name')?.textContent || 'Skill'} marked complete`);
    });
  });
}

function updateProgressUI() {
  if (!resultsContent || !currentAnalysis) return;
  const checklist = buildChecklist(currentAnalysis);
  const completed = getCompletedSkills();
  const count = checklist.filter((item) => completed.has(item.key)).length;
  const total = checklist.length;
  const percent = total ? Math.round((count / total) * 100) : 0;
  const progressRing = $('#progressRing');
  if (progressRing) progressRing.style.setProperty('--progress', `${percent}%`);
  const progressPercent = $('#progressPercent');
  if (progressPercent) progressPercent.textContent = `${percent}%`;
  const completedCount = $('#completedCount');
  if (completedCount) completedCount.textContent = `${count} of ${total} skills`;
  const progressMessage = $('#progressMessage');
  if (progressMessage) progressMessage.textContent = total && count === total ? 'Look at you — every skill checked off.' : count ? 'Nice work. Keep your momentum going.' : 'Every small step adds up.';
  const progressBar = $('#progressBar');
  if (progressBar) progressBar.style.width = `${percent}%`;
  const checklistStatus = $('#checklistStatus');
  if (checklistStatus) checklistStatus.textContent = total ? `${count} complete · ${total - count} to explore` : 'No skills to explore yet';
  $('#summaryProgress').textContent = `${percent}%`;
}

function setMode(mode, note) {
  currentMode = mode;
  const badge = $('#analysisMode');
  if (badge) {
    badge.classList.toggle('mode-gemini', mode === 'gemini');
    const labels = { sample: 'SAMPLE PREVIEW', demo: 'DEMO MODE', gemini: 'GEMINI ANALYSIS', saved: 'SAVED PLAN' };
    badge.innerHTML = `<span class="mode-badge-dot"></span>${labels[mode] || 'ANALYSIS'}`;
  }
  analysisNote.textContent = note || '';
  analysisNote.hidden = !note;
}

function showToast(message) {
  if (!toast || !toastMessage) return;
  toastMessage.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2450);
}

function updateCharacterCount() {
  const count = jobDescription.value.length;
  $('#charCount').textContent = `${count.toLocaleString()} / 12,000`;
  $('#charCount').classList.toggle('is-near-limit', count > 10800);
}

function setLoading(isLoading) {
  analyzerCard.classList.toggle('is-loading', isLoading);
  analyzeButton.disabled = isLoading;
  analyzeForm.setAttribute('aria-busy', String(isLoading));
  $('.analyze-label', analyzeButton).textContent = isLoading ? 'Making sense of it…' : 'Analyze description';
}

async function requestAnalysis(description) {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || 'We could not analyze this description. Please try again.');
  if (!payload.analysis) throw new Error('The analysis response was incomplete.');
  return payload;
}

function setApiStatus(text, mode) {
  const status = $('#apiStatus');
  const hint = $('#modeHint');
  if (status) status.textContent = text;
  if (hint) hint.textContent = mode === 'gemini'
    ? 'Gemini is connected on the server. Your key never reaches this page.'
    : 'Gemini is not configured on the server.';
}

async function checkHealth() {
  try {
    const response = await fetch('/api/health', { cache: 'no-store' });
    if (!response.ok) throw new Error('Unavailable');
    const data = await response.json();
    setApiStatus(data.aiConfigured ? 'Gemini connected' : 'Gemini configuration required', data.aiConfigured ? 'gemini' : 'unconfigured');
  } catch {
    setApiStatus('Server unavailable', 'unconfigured');
  }
}

function buildSummaryText() {
  const analysis = currentAnalysis;
  const lines = [
    `JOB SKILL DECODER — ${analysis.jobTitle}`,
    '',
    `ROLE: ${analysis.roleSummary}`,
    `IN PLAIN ENGLISH: ${analysis.dayToDay}`,
    '',
    'WHAT YOU MAY DO:',
    ...(analysis.responsibilities.length ? analysis.responsibilities.map((item) => `• ${item}`) : ['• See the original job posting for details.']),
    '',
    'TECHNICAL SKILLS:',
    ...(analysis.technicalSkills.length ? analysis.technicalSkills.map((item) => `• ${item.name} — ${item.priority}`) : ['• None identified']),
    '',
    'PEOPLE SKILLS:',
    ...(analysis.softSkills.length ? analysis.softSkills.map((item) => `• ${item.name}`) : ['• None explicitly named']),
    '',
    'RECOMMENDED LEARNING ORDER:',
    ...(analysis.learningOrder.length ? analysis.learningOrder.map((item, index) => `${index + 1}. ${item}`) : ['1. Start with a core skill from the posting']),
    '',
    'Learning estimates are flexible. Always check the original job posting for final requirements.'
  ];
  return lines.join('\n');
}

async function copySummary() {
  const text = buildSummaryText();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporary = document.createElement('textarea');
      temporary.value = text;
      temporary.setAttribute('readonly', '');
      temporary.style.position = 'fixed';
      temporary.style.opacity = '0';
      document.body.appendChild(temporary);
      temporary.select();
      const success = document.execCommand('copy');
      temporary.remove();
      if (!success) throw new Error('Copy failed');
    }
    showToast('Summary copied to clipboard.');
  } catch {
    showToast('Could not copy. Try selecting the summary manually.');
  }
}

function savedAnalyses() {
  const value = readStorage(STORAGE.saved, []);
  return Array.isArray(value) ? value.filter((item) => item && item.id && item.analysis) : [];
}

function refreshSavedCount() {
  const count = savedAnalyses().length;
  $('#savedCount').textContent = String(count);
}

function saveCurrentAnalysis() {
  const description = currentAnalysisDescription.trim();
  if (!description) {
    showToast('Add a job description before saving.');
    $('#analyzer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const entries = savedAnalyses();
  const existing = entries.find((item) => item.description === description);
  const entry = {
    id: existing?.id || `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: currentAnalysis.jobTitle || 'Job analysis',
    description,
    analysis: currentAnalysis,
    savedAt: new Date().toISOString()
  };
  const next = [entry, ...entries.filter((item) => item.description !== description)].slice(0, 20);
  if (writeStorage(STORAGE.saved, next)) {
    refreshSavedCount();
    showToast(existing ? 'Saved analysis updated.' : 'Analysis saved on this device.');
  }
}

function formatSavedDate(value) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
  } catch {
    return 'Saved on this device';
  }
}

function renderSavedList() {
  const entries = savedAnalyses();
  const container = $('#savedItems');
  if (!entries.length) {
    container.innerHTML = '<div class="saved-empty"><strong>Your library is ready when you are.</strong>Save an analysis to keep its job description and roadmap here on this device.</div>';
    $('#clearSaved').disabled = true;
    return;
  }
  $('#clearSaved').disabled = false;
  container.innerHTML = entries.map((entry) => `<div class="saved-row" data-saved-id="${escapeHTML(entry.id)}"><span class="saved-row-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h10l4 4V20H5z"/><path d="M14.5 4.5v4h4M8.5 12h7M8.5 15.5h5"/></svg></span><div class="saved-row-copy"><strong>${escapeHTML(entry.title || 'Job analysis')}</strong><small>${escapeHTML(formatSavedDate(entry.savedAt))} · ${escapeHTML((entry.description || '').slice(0, 84))}${(entry.description || '').length > 84 ? '…' : ''}</small></div><div class="saved-row-actions"><button type="button" data-action="load">Open</button><button type="button" class="delete-saved" data-action="delete" aria-label="Delete saved analysis">×</button></div></div>`).join('');
}

function openSavedDialog() {
  closeMobileNav();
  renderSavedList();
  savedModal.classList.add('open');
  savedModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#closeSaved').focus();
}

function closeSavedDialog() {
  savedModal.classList.remove('open');
  savedModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  $('#openSaved').focus();
}

function setCurrentSaved(entry) {
  currentAnalysisDescription = entry.description || '';
  jobDescription.value = entry.description || '';
  updateCharacterCount();
  validationMessage.textContent = '';
  renderAnalysis(entry.analysis);
  setMode('saved', `Loaded “${entry.title || entry.analysis.jobTitle}” from your saved analyses.`);
  closeSavedDialog();
  $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast('Saved analysis opened.');
}

function watchSections() {
  if (sectionObserver) sectionObserver.disconnect();
  if (!('IntersectionObserver' in window)) return;
  const elements = ['overview', 'analyzer', 'results', 'roadmap', 'progress'].map((id) => document.getElementById(id)).filter(Boolean);
  sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const id = visible[0].target.id;
    $$('.nav-link[data-section]').forEach((link) => link.classList.toggle('active', link.dataset.section === id));
  }, { rootMargin: '-18% 0px -70% 0px', threshold: 0 });
  elements.forEach((element) => sectionObserver.observe(element));
}

function scrollToAnalyzer() {
  $('#analyzer').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => jobDescription.focus({ preventScroll: true }), 350);
}

function closeMobileNav() {
  $('#sidebar').classList.remove('open');
  $('#sidebarBackdrop').classList.remove('open');
  $('#mobileMenuButton').setAttribute('aria-expanded', 'false');
}

function setupEvents() {
  jobDescription.addEventListener('input', () => {
    updateCharacterCount();
    validationMessage.textContent = '';
  });

  $('#sampleButton').addEventListener('click', () => {
    jobDescription.value = SAMPLE_DESCRIPTION;
    updateCharacterCount();
    validationMessage.textContent = '';
    jobDescription.focus();
    showToast('Sample job description added.');
  });

  $('#clearButton').addEventListener('click', () => {
    jobDescription.value = '';
    updateCharacterCount();
    validationMessage.textContent = '';
    jobDescription.focus();
    showToast('Description cleared.');
  });

  analyzeForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const description = jobDescription.value.trim();
    validationMessage.textContent = '';
    if (!description) {
      validationMessage.textContent = 'Paste a job description or load the sample first.';
      jobDescription.focus();
      return;
    }
    if (description.length > 12000) {
      validationMessage.textContent = 'Please keep the description under 12,000 characters.';
      return;
    }
    setLoading(true);
    try {
      const result = await requestAnalysis(description);
      currentAnalysisDescription = description;
      renderAnalysis(result.analysis);
      setMode('gemini', result.note || 'Your job description has been analyzed.');
      if (result.mode === 'gemini') setApiStatus('Gemini connected', 'gemini');
      $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Your Gemini analysis is ready.');
    } catch (error) {
      validationMessage.textContent = error.message;
      setMode('gemini', 'Gemini analysis could not be completed.');
      showToast(error.message);
    } finally {
      setLoading(false);
    }
  });

  $('#startButton').addEventListener('click', scrollToAnalyzer);
  $('#copyButton').addEventListener('click', copySummary);
  $('#saveButton').addEventListener('click', saveCurrentAnalysis);
  $('#openSaved').addEventListener('click', openSavedDialog);
  $('#closeSaved').addEventListener('click', closeSavedDialog);
  $('#clearSaved').addEventListener('click', () => {
    if (!savedAnalyses().length) return;
    if (window.confirm('Remove all saved analyses from this device?')) {
      writeStorage(STORAGE.saved, []);
      refreshSavedCount();
      renderSavedList();
      showToast('Saved list cleared.');
    }
  });
  savedModal.addEventListener('click', (event) => {
    if (event.target === savedModal) closeSavedDialog();
  });
  $('#savedItems').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const row = button.closest('[data-saved-id]');
    const id = row?.dataset.savedId;
    if (!id) return;
    const entries = savedAnalyses();
    const entry = entries.find((item) => item.id === id);
    if (button.dataset.action === 'load' && entry) setCurrentSaved(entry);
    if (button.dataset.action === 'delete') {
      writeStorage(STORAGE.saved, entries.filter((item) => item.id !== id));
      refreshSavedCount();
      renderSavedList();
      showToast('Saved analysis removed.');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (savedModal.classList.contains('open')) closeSavedDialog();
      closeMobileNav();
    }
  });

  $('#mobileMenuButton').addEventListener('click', () => {
    const isOpen = $('#sidebar').classList.toggle('open');
    $('#sidebarBackdrop').classList.toggle('open', isOpen);
    $('#mobileMenuButton').setAttribute('aria-expanded', String(isOpen));
  });
  $('#sidebarBackdrop').addEventListener('click', closeMobileNav);
  $$('.nav-link[href^="#"]').forEach((link) => link.addEventListener('click', closeMobileNav));
}

function init() {
  setupEvents();
  updateCharacterCount();
  renderAnalysis(SAMPLE_ANALYSIS);
  setMode('sample', 'This is a sample analysis to help you explore the app. Run an analysis to personalize your results.');
  refreshSavedCount();
  checkHealth();
}

init();
