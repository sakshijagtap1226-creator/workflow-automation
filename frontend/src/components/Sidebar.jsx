import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaTicketAlt,
  FaProjectDiagram,
  FaBell,
  FaUser,
  FaUsers,
} from "react-icons/fa";

function Sidebar() {

  const { user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  return (

    <>

      <button
        className="menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>

        <div className="logo">

          <h2>AI Workflow</h2>

        </div>

        <nav>

          <NavLink to="/dashboard">
            <FaHome />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tickets">
            <FaTicketAlt />
            <span>Tickets</span>
          </NavLink>

          <NavLink to="/workflows">
            <FaProjectDiagram />
            <span>Workflows</span>
          </NavLink>

          <NavLink to="/notifications">
            <FaBell />
            <span>Notifications</span>
          </NavLink>

          <NavLink to="/profile">
            <FaUser />
            <span>Profile</span>
          </NavLink>

          {user?.role === "admin" && (

            <NavLink to="/admin/users">

              <FaUsers />

              <span>User Management</span>

            </NavLink>
          
          )}
          <NavLink
  to="/dashboard"
  onClick={() => setIsOpen(false)}
>
  Dashboard
</NavLink>

        </nav>

      </aside>

    </>

  );

}

export default Sidebar;