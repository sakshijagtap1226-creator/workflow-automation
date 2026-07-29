import axios from "axios";

// ==========================================
// Base API URL
// ==========================================

const API = "http://127.0.0.1:8000/finance";

// ==========================================
// INVOICE APIs
// ==========================================

export const getInvoices = () => {
    return axios.get(`${API}/invoices`);
};

export const getInvoiceById = (id) => {
    return axios.get(`${API}/invoices/${id}`);
};

export const createInvoice = (invoice) => {
    return axios.post(`${API}/invoices`, invoice);
};

export const updateInvoice = (id, invoice) => {
    return axios.put(`${API}/invoices/${id}`, invoice);
};

export const deleteInvoice = (id) => {
    return axios.delete(`${API}/invoices/${id}`);
};

// ==========================================
// EXPENSE APIs
// ==========================================

export const getExpenses = () => {
    return axios.get(`${API}/expenses`);
};

export const getExpenseById = (id) => {
    return axios.get(`${API}/expenses/${id}`);
};

export const createExpense = (expense) => {
    return axios.post(`${API}/expenses`, expense);
};

export const updateExpense = (id, expense) => {
    return axios.put(`${API}/expenses/${id}`, expense);
};

export const deleteExpense = (id) => {
    return axios.delete(`${API}/expenses/${id}`);
};

// ==========================================
// DASHBOARD API
// ==========================================

export const getDashboardSummary = () => {
    return axios.get(`${API}/dashboard`);
};

// ==========================================
// FINANCE AI API
// ==========================================

export const askFinanceAI = (message) => {
    return axios.post(`${API}/ai/chat`, {
        message: message,
    });
};

// ==========================================
// REPORT DOWNLOAD APIs
// ==========================================

// Invoice Report
export const downloadInvoiceReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/invoices`,
        {
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};

// Expense Report
export const downloadExpenseReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/expenses`,
        {
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};

// Dashboard Report
export const downloadDashboardReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/dashboard`,
        {
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};import axios from "axios";

// ==========================================
// Base API URL
// ==========================================

const API = "http://127.0.0.1:8000/api/finance";

// ==========================================
// JWT Token
// ==========================================

const getAuthHeaders = () => {

    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

};

// ==========================================
// INVOICE APIs
// ==========================================

export const getInvoices = () => {
    return axios.get(
        `${API}/invoices`,
        getAuthHeaders()
    );
};

export const getInvoiceById = (id) => {
    return axios.get(
        `${API}/invoices/${id}`,
        getAuthHeaders()
    );
};

export const createInvoice = (invoice) => {
    return axios.post(
        `${API}/invoices`,
        invoice,
        getAuthHeaders()
    );
};

export const updateInvoice = (id, invoice) => {
    return axios.put(
        `${API}/invoices/${id}`,
        invoice,
        getAuthHeaders()
    );
};

export const deleteInvoice = (id) => {
    return axios.delete(
        `${API}/invoices/${id}`,
        getAuthHeaders()
    );
};

// ==========================================
// EXPENSE APIs
// ==========================================

export const getExpenses = () => {
    return axios.get(
        `${API}/expenses`,
        getAuthHeaders()
    );
};

export const getExpenseById = (id) => {
    return axios.get(
        `${API}/expenses/${id}`,
        getAuthHeaders()
    );
};

export const createExpense = (expense) => {
    return axios.post(
        `${API}/expenses`,
        expense,
        getAuthHeaders()
    );
};

export const updateExpense = (id, expense) => {
    return axios.put(
        `${API}/expenses/${id}`,
        expense,
        getAuthHeaders()
    );
};

export const deleteExpense = (id) => {
    return axios.delete(
        `${API}/expenses/${id}`,
        getAuthHeaders()
    );
};

// ==========================================
// DASHBOARD API
// ==========================================

export const getDashboardSummary = () => {
    return axios.get(
        `${API}/dashboard`,
        getAuthHeaders()
    );
};

// ==========================================
// FINANCE AI API
// ==========================================

export const askFinanceAI = (message) => {

    return axios.post(
        `${API}/ai/chat`,
        {
            message,
        },
        getAuthHeaders()
    );

};

// ==========================================
// REPORT DOWNLOAD APIs
// ==========================================

export const downloadInvoiceReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/invoices`,
        {
            ...getAuthHeaders(),
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};

export const downloadExpenseReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/expenses`,
        {
            ...getAuthHeaders(),
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};

export const downloadDashboardReport = (
    startDate,
    endDate,
    format
) => {

    return axios.get(
        `${API}/reports/dashboard`,
        {
            ...getAuthHeaders(),
            params: {
                start_date: startDate,
                end_date: endDate,
                format: format,
            },
            responseType: "blob",
        }
    );

};