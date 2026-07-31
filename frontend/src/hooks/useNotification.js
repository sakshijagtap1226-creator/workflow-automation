import { useEffect, useState } from "react";
import { getNotifications } from "../services/notificationService";

function useNotification() {

  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    loadNotifications();

  }, []);

  async function loadNotifications() {

    try {

      const data =
        await getNotifications();

      setNotifications(data);

    } catch (error) {

      console.error(error);

      setError(
        "Unable to load notifications."
      );

    } finally {

      setLoading(false);

    }

  }

  const unreadCount =
    notifications.filter(

      (notification) =>
        !notification.is_read

    ).length;

  return {

    notifications,

    unreadCount,

    loading,

    error,

    reload: loadNotifications,

  };

}

export default useNotification;