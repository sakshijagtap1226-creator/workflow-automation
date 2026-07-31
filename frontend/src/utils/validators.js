export function validateTicket(formData) {

  if (!formData.title.trim()) {

    return "Title is required.";

  }

  if (!formData.description.trim()) {

    return "Description is required.";

  }

  return "";

}

export function validateLogin(formData) {

  if (!formData.username.trim()) {

    return "Username is required.";

  }

  if (!formData.password.trim()) {

    return "Password is required.";

  }

  return "";

}