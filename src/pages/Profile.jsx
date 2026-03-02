import { useState } from "react";
import Navbar from "../components/Navbar";

function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

  const [user, setUser] = useState(storedUser);

  const handleUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("registeredUser", JSON.stringify(user));
    alert("Profile updated");
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-md">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>

        <form onSubmit={handleUpdate}>
          <input
            className="w-full border p-2 mb-3"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />

          <input
            className="w-full border p-2 mb-3"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />

          <input
            type="password"
            className="w-full border p-2 mb-3"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />

          <button className="bg-blue-500 text-white w-full py-2 rounded">
            Update Profile
          </button>
        </form>
      </div>
    </>
  );
}

export default Profile;