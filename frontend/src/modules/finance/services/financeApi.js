import axios from "axios";

const API = "http://127.0.0.1:8000/finance";

export const getInvoices = async () => {
    return axios.get(`${API}/invoices`);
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

export const getExpenses = async () => {
    return axios.get(`${API}/expenses`);
};

export const createExpense = async (data) => {
    const res = await axios.post(`${API}/expenses`, data);
    return res.data;
};

export const updateExpense = async (id, data) => {
    const res = await axios.put(`${API}/expenses/${id}`, data);
    return res.data;
};

export const deleteExpense = async (id) => {
    const res = await axios.delete(`${API}/expenses/${id}`);
    return res.data;
};

export const getDashboardSummary = () => {
    return axios.get(`${API}/dashboard`);
};

export const askFinanceAI = async (message) => {
    const res = await axios.post(`${API}/ai/chat`, {
        message,
    });

    return res.data;
};
