import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/finance";

// ======================
// Get All Invoices
// ======================
export const getInvoices = async () => {
  const response = await axios.get(`${API_URL}/invoices`);
  return response.data;
};

// ======================
// Get Invoice By ID
// ======================
export const getInvoiceById = async (invoiceId) => {
  const response = await axios.get(
    `${API_URL}/invoices/${invoiceId}`
  );
  return response.data;
};

// ======================
// Create Invoice
// ======================
export const createInvoice = async (invoiceData) => {
  const response = await axios.post(
    `${API_URL}/invoices`,
    invoiceData
  );
  return response.data;
};

// ======================
// Update Invoice
// ======================
export const updateInvoice = async (
  invoiceId,
  invoiceData
) => {
  const response = await axios.put(
    `${API_URL}/invoices/${invoiceId}`,
    invoiceData
  );
  return response.data;
};

// ======================
// Delete Invoice
// ======================
export const deleteInvoice = async (invoiceId) => {
  const response = await axios.delete(
    `${API_URL}/invoices/${invoiceId}`
  );
  return response.data;
};