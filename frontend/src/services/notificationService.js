import api from "./api";

export const getNotifications = async () => {
  const response = await api.get(
    "/notifications"
  );

  return response.data;
};

export const getUnreadNotifications = async () => {
  const response = await api.get(
    "/notifications/unread"
  );

  return response.data;
};

export const markNotificationAsRead = async (
  notificationId
) => {
  const response = await api.patch(
    `/notifications/${notificationId}/read`
  );

  return response.data;
};

// Kept as the public name used by the notifications page.
export const markNotificationRead = markNotificationAsRead;
