import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080', //Backend URL
});
export const addInventory = (inventoryData) => {
  return api.post('/inventory', inventoryData);
};

export default api;
