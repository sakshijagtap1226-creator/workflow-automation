// import axios from "axios";

// const API_URL = "http://127.0.0.1:8000/api/finance";

// // ================= INVOICE =================

// export const getInvoices = async () => {
//   const res = await axios.get(`${API_URL}/invoices`);
//   return res.data;
// };

// export const getInvoiceById = async (id) => {
//   const res = await axios.get(`${API_URL}/invoices/${id}`);
//   return res.data;
// };

// export const createInvoice = async (invoice) => {
//   const res = await axios.post(`${API_URL}/invoices`, invoice);
//   return res.data;
// };

// export const updateInvoice = async (id, invoice) => {
//   const res = await axios.put(`${API_URL}/invoices/${id}`, invoice);
//   return res.data;
// };

// export const deleteInvoice = async (id) => {
//   const res = await axios.delete(`${API_URL}/invoices/${id}`);
//   return res.data;
// };

// // ================= EXPENSE =================

// export const getExpenses = async () => {
//   const res = await axios.get(`${API_URL}/expenses`);
//   return res.data;
// };

// export const createExpense = async (expense) => {
//   const res = await axios.post(`${API_URL}/expenses`, expense);
//   return res.data;
// };

// export const updateExpense = async (id, expense) => {
//   const res = await axios.put(`${API_URL}/expenses/${id}`, expense);
//   return res.data;
// };

// export const deleteExpense = async (id) => {
//   const res = await axios.delete(`${API_URL}/expenses/${id}`);
//   return res.data;
// };

// // ================= AI =================

// export const askFinanceAI = async (message) => {
//   const res = await axios.post(`${API_URL}/ai/chat`, {
//     message,
//   });
//   return res.data;
// };




import axios from "axios";

const API = "http://127.0.0.1:8000/api/finance";

export const getInvoices = async () => {
  const res = await axios.get(`${API}/invoices`);
  return res.data;
};

export const createInvoice = async (data) => {
  const res = await axios.post(`${API}/invoices`, data);
  return res.data;
};

export const updateInvoice = async (id, data) => {
  const res = await axios.put(`${API}/invoices/${id}`, data);
  return res.data;
};

export const deleteInvoice = async (id) => {
  const res = await axios.delete(`${API}/invoices/${id}`);
  return res.data;
};

export const askFinanceAI = async (message) => {
  const res = await axios.post(`${API}/ai/chat`, {
    message,
  });
  return res.data;
};