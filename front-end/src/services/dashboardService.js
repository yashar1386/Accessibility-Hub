

const STORAGE_KEY = 'accessibility_issues';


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


const loadIssues = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
 
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultIssues));
  return defaultIssues;
};


const saveIssues = (issues) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
};


export const issueService = {
  
  getIssues: () => {
    return loadIssues();
  },

  
  createIssue: (issue) => {
    const issues = loadIssues();
    const newIssue = {
      ...issue,
      id: Date.now(), 
    };
    issues.push(newIssue);
    saveIssues(issues);
    return newIssue;
  },


  updateIssue: (id, updatedFields) => {
    const issues = loadIssues();
    const index = issues.findIndex((issue) => issue.id === id);
    if (index !== -1) {
      issues[index] = { ...issues[index], ...updatedFields };
      saveIssues(issues);
      return issues[index];
    }
    return null;
  },


  deleteIssue: (id) => {
    const issues = loadIssues();
    const filtered = issues.filter((issue) => issue.id !== id);
    saveIssues(filtered);
    return filtered;
  },
};