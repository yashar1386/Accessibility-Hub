import api from '../api/axiosConfig';

export const issueService = {
  getIssues: async () => {
    const response = await api.get('/issues');
    return response.data;
  },
  createIssue: async (issue) => {
    const response = await api.post('/issues', issue);
    return response.data;
  },
  updateIssue: async (id, updatedFields) => {
    const response = await api.put(`/issues/${id}`, updatedFields);
    return response.data;
  },
  deleteIssue: async (id) => {
    await api.delete(`/issues/${id}`);
  },
};

export const chartService = {
  getChart: async () => {
    const response = await api.get('/dashboard/chart');
    return response.data;
  },
};

export const activityService = {
  getActivities: async () => {
    const response = await api.get('/dashboard/activities');
    return response.data;
  },
};