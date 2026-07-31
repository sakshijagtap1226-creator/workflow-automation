import api from "./api";

export const getWorkflows = async () => {
  const response = await api.get("/workflows");

  return response.data;
};

export const getWorkflowById = async (
  workflowId
) => {
  const response = await api.get(
    `/workflows/${workflowId}`
  );

  return response.data;
};

export const triggerWorkflow = async (
  workflowId,
  data
) => {
  const response = await api.post(
    `/workflows/${workflowId}/trigger`,
    data
  );

  return response.data;
};

export const getWorkflowLogs = async (
  workflowId
) => {
  const response = await api.get(
    `/workflows/${workflowId}/logs`
  );

  return response.data;
};

// Kept as the public name used by the workflows page.
export const executeWorkflow = triggerWorkflow;
