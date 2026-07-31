import api from "./api";

export const getTickets = async () => {
  const response = await api.get("/support/tickets");
  return response.data;
};

export const getTicketById = async (ticketId) => {
  const response = await api.get(`/support/tickets/${ticketId}`);
  return response.data;
};

export const createTicket = async (ticketData) => {
  const response = await api.post("/support/tickets", ticketData);
  return response.data;
};

export const updateTicket = async (ticketId, ticketData) => {
  const response = await api.patch(
    `/support/tickets/${ticketId}`,
    ticketData
  );
  return response.data;
};

export const deleteTicket = async (ticketId) => {
  await api.delete(`/support/tickets/${ticketId}`);
};