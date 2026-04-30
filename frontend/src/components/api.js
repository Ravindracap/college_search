import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const api = axios.create({ baseURL: BASE });

export const getColleges = (params) => api.get('/colleges', { params });
export const getFilters = () => api.get('/colleges/filters');
export const getCollege = (id) => api.get('/colleges/' + id);
export const compareColleges = (ids) => api.get('/compare?ids=' + ids.join(','));
export const predictColleges = (data) => api.post('/predict', data);
export const getExams = () => api.get('/predict/exams');
