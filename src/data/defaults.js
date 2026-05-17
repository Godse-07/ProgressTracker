// ─── Default task templates ───────────────────────────────────────────────
export const TASK_TEMPLATES = [
  { id: 't1', name: 'Solve LeetCode Problems',    category: 'DSA Practice',        icon: '🧩', defaultTarget: 2 },
  { id: 't2', name: 'Read System Design Article', category: 'System Design',        icon: '🏗️', defaultTarget: 1 },
  { id: 't3', name: 'Work on Side Project',       category: 'Project Work',         icon: '💻', defaultTarget: 1 },
  { id: 't4', name: 'Apply to Companies',         category: 'Job Applications',     icon: '📨', defaultTarget: 3 },
  { id: 't5', name: 'Practice Interview Qs',      category: 'Interview Prep',       icon: '🎤', defaultTarget: 1 },
  { id: 't6', name: 'LinkedIn Activity',          category: 'Networking/LinkedIn',  icon: '🤝', defaultTarget: 1 },
  { id: 't7', name: 'Update Resume',              category: 'Resume Updates',       icon: '📄', defaultTarget: 1 },
];

export const CATEGORIES = [
  { name: 'DSA Practice',       color: '#6366f1', icon: '🧩' },
  { name: 'System Design',      color: '#a78bfa', icon: '🏗️' },
  { name: 'Project Work',       color: '#a3e635', icon: '💻' },
  { name: 'Job Applications',   color: '#fbbf24', icon: '📨' },
  { name: 'Interview Prep',     color: '#f87171', icon: '🎤' },
  { name: 'Networking/LinkedIn',color: '#38bdf8', icon: '🤝' },
  { name: 'Resume Updates',     color: '#fb923c', icon: '📄' },
];

// ─── Default skills ───────────────────────────────────────────────────────
export const DEFAULT_SKILLS = {
  'DSA':                 { rating: 4, target: 8, icon: '🧩', color: '#6366f1' },
  'Java':                { rating: 5, target: 8, icon: '☕', color: '#f59e0b' },
  'Spring Boot':         { rating: 4, target: 8, icon: '🌱', color: '#22c55e' },
  'React':               { rating: 5, target: 8, icon: '⚛️', color: '#38bdf8' },
  'System Design':       { rating: 3, target: 8, icon: '🏗️', color: '#a78bfa' },
  'SQL':                 { rating: 5, target: 7, icon: '🗄️', color: '#fb923c' },
  'Docker':              { rating: 3, target: 7, icon: '🐋', color: '#0ea5e9' },
  'GCP':                 { rating: 2, target: 6, icon: '☁️', color: '#4ade80' },
  'Behavioral Interview':{ rating: 4, target: 8, icon: '🎤', color: '#f43f5e' },
  'Resume Quality':      { rating: 5, target: 9, icon: '📄', color: '#d946ef' },
};

// ─── Daily quests pool ────────────────────────────────────────────────────
export const DAILY_QUESTS = [
  { id: 'q1',  text: 'Solve 2 LeetCode Medium problems',    xp: 40,  category: 'DSA Practice' },
  { id: 'q2',  text: 'Apply to 3 new companies today',      xp: 50,  category: 'Job Applications' },
  { id: 'q3',  text: 'Write a System Design document',      xp: 45,  category: 'System Design' },
  { id: 'q4',  text: 'Update your LinkedIn profile',        xp: 25,  category: 'Networking/LinkedIn' },
  { id: 'q5',  text: 'Do a mock interview session',         xp: 60,  category: 'Interview Prep' },
  { id: 'q6',  text: 'Commit code to your side project',   xp: 35,  category: 'Project Work' },
  { id: 'q7',  text: 'Solve 1 Hard LeetCode problem',      xp: 70,  category: 'DSA Practice' },
  { id: 'q8',  text: 'Research 5 target companies',        xp: 30,  category: 'Job Applications' },
  { id: 'q9',  text: 'Read about microservices design',     xp: 40,  category: 'System Design' },
  { id: 'q10', text: 'Connect with 3 engineers on LinkedIn', xp: 20, category: 'Networking/LinkedIn' },
  { id: 'q11', text: 'Practice STAR behavioral questions',  xp: 35,  category: 'Interview Prep' },
  { id: 'q12', text: 'Tailor resume for 2 job postings',   xp: 40,  category: 'Resume Updates' },
  { id: 'q13', text: 'Solve 3 Easy + 1 Medium LeetCode',   xp: 45,  category: 'DSA Practice' },
  { id: 'q14', text: 'Follow up on pending applications',  xp: 25,  category: 'Job Applications' },
  { id: 'q15', text: 'Study a new Spring Boot feature',    xp: 35,  category: 'Project Work' },
];

export const BOSS_BATTLES = [
  { id: 'b1', text: 'Complete a full mock interview end-to-end with a peer',       xp: 150 },
  { id: 'b2', text: 'Build and deploy a full mini-project to showcase',            xp: 200 },
  { id: 'b3', text: 'Design an entire system end-to-end (Twitter / URL Shortener)',xp: 180 },
  { id: 'b4', text: 'Apply to 15 companies in a single week',                      xp: 160 },
  { id: 'b5', text: 'Solve 10 Medium LeetCode problems this week',                 xp: 170 },
  { id: 'b6', text: 'Get an interview callback and schedule it',                   xp: 250 },
  { id: 'b7', text: 'Record a video of yourself explaining a concept clearly',     xp: 140 },
];

// ─── XP Levels ────────────────────────────────────────────────────────────
export const XP_LEVELS = [
  { level: 1, name: 'Fresher',      minXP: 0,    maxXP: 300,  badge: '🌱' },
  { level: 2, name: 'Grinder',      minXP: 300,  maxXP: 800,  badge: '⚡' },
  { level: 3, name: 'Mid-Level',    minXP: 800,  maxXP: 1500, badge: '🔥' },
  { level: 4, name: 'Senior Hunter',minXP: 1500, maxXP: 2500, badge: '💎' },
  { level: 5, name: 'Elite Dev',    minXP: 2500, maxXP: 9999, badge: '👑' },
];

// ─── Motivational quotes ──────────────────────────────────────────────────
export const QUOTES = [
  { text: "The grind now, or the regret later. You decide.", author: "Unknown" },
  { text: "Consistency beats talent when talent doesn't practice consistently.", author: "Twyla Tharp" },
  { text: "Every LeetCode problem you skip is one step backward. Every one you solve is two steps forward.", author: "" },
  { text: "You don't rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
  { text: "Stop wishing for it. Start working for it.", author: "" },
  { text: "The job you want won't come to you. You have to outwork everyone else who wants it.", author: "" },
  { text: "Your current salary is a negotiation result, not your market value. Go find your market value.", author: "" },
  { text: "Be so good they can't ignore you.", author: "Steve Martin" },
  { text: "It's not about being the best. It's about being better than you were yesterday.", author: "" },
  { text: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" },
  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Pressure makes diamonds.", author: "" },
  { text: "Your 4 LPA today is your motivation, not your destination.", author: "" },
  { text: "One year from now, you'll wish you had started today.", author: "" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "" },
  { text: "Dream big. Work hard. Stay humble. That's the formula.", author: "" },
  { text: "The only way to do great work is to love what you do, and build what matters.", author: "Steve Jobs" },
  { text: "Interview prep is reps. More reps = more confidence = offer.", author: "" },
  { text: "Your job is to make 'no' irrelevant. Be so prepared they have to say yes.", author: "" },
  { text: "Stop managing your time. Start managing your energy.", author: "" },
  { text: "Every application is a lottery ticket. Buy more tickets.", author: "" },
  { text: "Progress, not perfection.", author: "" },
  { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma" },
  { text: "The pain of discipline is far less than the pain of regret.", author: "" },
  { text: "You are one good interview away from changing your life.", author: "" },
];

// ─── Kanban columns ───────────────────────────────────────────────────────
export const KANBAN_STAGES = [
  { id: 'applied',   label: 'Applied',        color: '#6366f1' },
  { id: 'oa',        label: 'OA',             color: '#38bdf8' },
  { id: 'round1',    label: 'Interview R1',   color: '#a78bfa' },
  { id: 'hr',        label: 'HR Round',       color: '#fbbf24' },
  { id: 'offer',     label: 'Offer 🎉',       color: '#a3e635' },
  { id: 'rejected',  label: 'Rejected',       color: '#f87171' },
];

export const COMPANY_TYPES = ['Product', 'MNC', 'Startup', 'FAANG', 'Other'];

// ─── Default app state ────────────────────────────────────────────────────
export const DEFAULT_STATE = {
  goals: {
    targetCTC: 7,
    currentCTC: 4,
    startDate: new Date().toISOString().split('T')[0],
    currency: 'LPA',
    whyReason: '',
  },
  dailyTasks: [],
  jobApplications: [],
  skills: DEFAULT_SKILLS,
  questor: {
    xp: 0,
    completedQuests: {},   // { 'YYYY-MM-DD': [questId, ...] }
    completedBosses: {},   // { weekKey: bossId }
    currentQuestIdx: 0,
    currentBossIdx: 0,
    lastQuestDate: '',
    lastBossWeek: '',
  },
  weeklyReviews: [],
  dailyScores: {},         // { 'YYYY-MM-DD': 0-100 }
  streaks: {},             // { category: count }
};
