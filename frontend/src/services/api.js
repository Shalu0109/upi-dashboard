// api.js - Central place for all backend calls
// WHY: If backend URL changes, we update it in ONE place only

import axios from "axios";

const BASE_URL = "http://localhost:8000";

// Fetch all transactions
export const fetchTransactions = async () => {
  const res = await axios.get(`${BASE_URL}/transactions`);
  return res.data;
};

// Fetch summary/analytics data
export const fetchSummary = async () => {
  const res = await axios.get(`${BASE_URL}/summary`);
  return res.data;
};

// Update category for a transaction (called when dropdown changes)
export const updateCategory = async (id, category) => {
  const res = await axios.put(`${BASE_URL}/transactions/${id}`, { category });
  return res.data;
};
