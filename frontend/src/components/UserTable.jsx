function UserTable({

  users,

  onEdit,

  onDelete

}) {

  return (

    <div className="table-container">

      <table className="user-table">

        <thead>

          <tr>

            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {users.length === 0 ? (

            <tr>

              <td
                colSpan="4"
                className="empty-row"
              >
                No users found.
              </td>

            </tr>

          ) : (

            users.map((user) => (

              <tr key={user.id}>

                <td>{user.username}</td>

                <td>{user.email}</td>

                <td>{user.role}</td>

                <td>

                  <button
                    className="table-button edit-button"
                    onClick={() => onEdit(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="table-button delete-button"
                    onClick={() => onDelete(user)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default UserTable;