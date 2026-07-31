import { useEffect, useState } from "react";

import {
  getProfile,
} from "../services/userService";

import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import ProfileCard from "../components/ProfileCard";

function Profile() {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    async function loadProfile() {

      try {

        const data = await getProfile();

        setUser(data);

      } catch {

        setError("Unable to load profile.");

      } finally {

        setLoading(false);

      }

    }

    loadProfile();

  }, []);

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (

    <div className="profile-page">

      <h1>My Profile</h1>

      <ProfileCard user={user} />

    </div>

  );

}

export default Profile;