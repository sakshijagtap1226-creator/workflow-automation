import { useEffect, useState } from "react";

import {
  getNotifications,
  markNotificationRead,
} from "../services/notificationService";

import NotificationCard from "../components/NotificationCard";

import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";
import ErrorMessage from "../components/ui/ErrorMessage";

import {
  showSuccess,
  showError,
} from "../utils/toast";

function Notifications() {

  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    loadNotifications();

  }, []);

  async function loadNotifications() {

    try {

      const data = await getNotifications();

      setNotifications(data);

    }

    catch {

      setError("Unable to load notifications.");

    }

    finally {

      setLoading(false);

    }

  }

  async function handleRead(id) {

    try {

      await markNotificationRead(id);

      showSuccess("Notification marked as read.");

      loadNotifications();

    }

    catch {

      showError("Unable to update notification.");

    }

  }

  if (loading)
    return <Loader />;

  if (error)
    return <ErrorMessage message={error} />;

  return (

    <div className="notifications-page">

      <h1>Notifications</h1>

      {

        notifications.length === 0

          ?

          <EmptyState
            message="No notifications available."
          />

          :

          notifications.map((notification) => (

            <NotificationCard

              key={notification.id}

              notification={notification}

              onMarkRead={handleRead}

            />

          ))

      }

    </div>

  );

}

export default Notifications;