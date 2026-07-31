export function isAdmin(user) {
  return user?.role === "admin";
}

export function canManageUsers(user) {
  return user?.role === "admin";
}

export function canViewDashboard(user) {
  return !!user;
}