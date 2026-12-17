import api from './api.js';

const taskService = {
  async list(filters = {}) {
    const { data } = await api.get('/tasks', { params: filters });
    return data.tasks;
  },
  async get(id) {
    const { data } = await api.get(`/tasks/${id}`);
    return data.task;
  },
  async create(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.task;
  },
  async update(id, payload) {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data.task;
  },
  async remove(id) {
    await api.delete(`/tasks/${id}`);
  },
  async stats() {
    const { data } = await api.get('/tasks/stats');
    return data.stats;
  }
};

export default taskService;
