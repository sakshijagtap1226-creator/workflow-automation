import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  getUsers,
  deleteUser,
} from "../services/userService";

import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import EmptyState from "../components/ui/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";

import UserTable from "../components/UserTable";

function UserManagement() {

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showDialog, setShowDialog] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {

    loadUsers();

  }, []);

  async function loadUsers() {

    try {

      setLoading(true);

      const data = await getUsers();

      setUsers(data);

      setError("");

    } catch (error) {

      console.error(error);

      setError("Unable to load users.");

      toast.error("Failed to load users.");

    } finally {

      setLoading(false);

    }

  }

  function handleDeleteClick(user) {

    setSelectedUser(user);

    setShowDialog(true);

  }

  async function confirmDelete() {

    try {

      await deleteUser(selectedUser.id);

      toast.success("User deleted successfully.");

      setShowDialog(false);

      setSelectedUser(null);

      loadUsers();

    } catch (error) {

      console.error(error);

      toast.error("Failed to delete user.");

    }

  }

  function handleEdit(user) {

    console.log("Edit User:", user);

    toast.info("Edit functionality coming soon.");

  }

  function closeDialog() {

    setShowDialog(false);

    setSelectedUser(null);

  }

  if (loading) {

    return <Loader />;

  }

  if (error) {

    return <ErrorMessage message={error} />;

  }

  return (

    <div className="user-page">

      <h1>User Management</h1>

      {

        users.length === 0

        ? (

          <EmptyState
            message="No users available."
          />

        )

        : (

          <UserTable

            users={users}

            onEdit={handleEdit}

            onDelete={handleDeleteClick}

          />

        )

      }

      <ConfirmDialog

        isOpen={showDialog}

        title="Delete User"

        message={`Are you sure you want to delete "${selectedUser?.username}"? This action cannot be undone.`}

        onConfirm={confirmDelete}

        onCancel={closeDialog}

      />

    </div>

  );

}

export default UserManagement;
