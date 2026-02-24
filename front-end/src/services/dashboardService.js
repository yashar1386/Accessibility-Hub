const STORAGE_KEY_ISSUES = 'accessibility_issues';
const STORAGE_KEY_CHART = 'dashboard_chart';
const STORAGE_KEY_ACTIVITIES = 'dashboard_activities';


const defaultIssues = [
  {
    id: 1,
    title: 'Narrow Doorways',
    description: 'Main entrance below 32 inches wide',
    severity: 'high',
    reports: 8,
  },
  {
    id: 2,
    title: 'No Braille Menus',
    description: 'Missing accessible menu formats',
    severity: 'medium',
    reports: 5,
  },
];

const defaultChart = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  scores: [65, 68, 70, 72, 75, 78], 
};

const defaultActivities = [
  {
    id: 1,
    description: 'Issue resolved: Door width',
    timestamp: Date.now() - 2 * 60 * 60 * 1000, 
    type: 'issue_resolved',
  },
  {
    id: 2,
    description: 'New issue: Bathroom access',
    timestamp: Date.now() - 5 * 60 * 60 * 1000,
    type: 'issue_created',
  },
  {
    id: 3,
    description: 'Checklist item completed',
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    type: 'checklist_completed',
  },
];


const load = (key, defaultValue) => {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaultValue));
  return defaultValue;
};

const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};


export const issueService = {
  getIssues: () => load(STORAGE_KEY_ISSUES, defaultIssues),

  createIssue: (issue) => {
    const issues = load(STORAGE_KEY_ISSUES, defaultIssues);
    const newIssue = { ...issue, id: Date.now() };
    issues.push(newIssue);
    save(STORAGE_KEY_ISSUES, issues);

    activityService.addActivity({
      description: `New issue: ${issue.title}`,
      type: 'issue_created',
    });
    return newIssue;
  },

  updateIssue: (id, updatedFields) => {
    const issues = load(STORAGE_KEY_ISSUES, defaultIssues);
    const index = issues.findIndex((i) => i.id === id);
    if (index !== -1) {
      const oldIssue = issues[index];
      issues[index] = { ...oldIssue, ...updatedFields };
      save(STORAGE_KEY_ISSUES, issues);

      activityService.addActivity({
        description: `Issue updated: ${issues[index].title}`,
        type: 'issue_updated',
      });
      return issues[index];
    }
    return null;
  },

  deleteIssue: (id) => {
    const issues = load(STORAGE_KEY_ISSUES, defaultIssues);
    const issue = issues.find((i) => i.id === id);
    const filtered = issues.filter((i) => i.id !== id);
    save(STORAGE_KEY_ISSUES, filtered);

    if (issue) {
      activityService.addActivity({
        description: `Issue deleted: ${issue.title}`,
        type: 'issue_deleted',
      });
    }
    return filtered;
  },
};


export const chartService = {
  getChart: () => load(STORAGE_KEY_CHART, defaultChart),

  updateScores: (newScores) => {
    const chart = load(STORAGE_KEY_CHART, defaultChart);
    chart.scores = newScores;
    save(STORAGE_KEY_CHART, chart);
    return chart;
  },

 
  setMonthScore: (monthIndex, score) => {
    const chart = load(STORAGE_KEY_CHART, defaultChart);
    if (monthIndex >= 0 && monthIndex < chart.scores.length) {
      chart.scores[monthIndex] = score;
      save(STORAGE_KEY_CHART, chart);
    }
    return chart;
  },
};


export const activityService = {
  getActivities: () => load(STORAGE_KEY_ACTIVITIES, defaultActivities),

  addActivity: (activity) => {
    const activities = load(STORAGE_KEY_ACTIVITIES, defaultActivities);
    const newActivity = {
      id: Date.now() + Math.random(),
      timestamp: Date.now(),
      ...activity,
    };
    activities.unshift(newActivity); // newest first
    // Keep only the last 20 activities
    if (activities.length > 20) activities.pop();
    save(STORAGE_KEY_ACTIVITIES, activities);
    return newActivity;
  },

  clearActivities: () => {
    save(STORAGE_KEY_ACTIVITIES, []);
  },
};