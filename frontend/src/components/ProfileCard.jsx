function ProfileCard({ user }) {
  return (
    <div className="profile-card">

      <div className="profile-avatar">
        {user?.username?.charAt(0).toUpperCase()}
      </div>

      <div className="profile-info">

        <h2>{user?.username}</h2>

        <p>{user?.email}</p>

        <span className="role-badge">
          {user?.role}
        </span>

      </div>

    </div>
  );
}

export default ProfileCard;