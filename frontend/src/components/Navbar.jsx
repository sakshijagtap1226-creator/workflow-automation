import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import { getNotifications } from "../services/notificationService";

function Navbar() {

  const { user } = useAuth();

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    async function loadNotifications() {

      try {

        const data = await getNotifications();

        setNotifications(data);

      } catch (error) {

        console.error(error);

      }

    }

    loadNotifications();

  }, []);

  const unreadCount = notifications.filter(

    (notification) => !notification.is_read

  ).length;

  return (

    <header className="navbar">

      <div className="navbar-title">

        <h2>

          AI Workflow Automation

        </h2>

      </div>

      <div className="navbar-right">

        <Link
          to="/notifications"
          className="notification-button"
        >

          <FaBell size={20} />

          {

            unreadCount > 0 && (

              <span className="notification-badge">

                {unreadCount}

              </span>

            )

          }

        </Link>

        <Link
          to="/profile"
          className="profile-button"
        >

          <FaUserCircle size={34} />

          <div className="profile-text">

            <strong>

              {user?.username}

            </strong>

            <small>

              {user?.role}

            </small>

          </div>

        </Link>

      </div>

    </header>

  );

}

export default Navbar;