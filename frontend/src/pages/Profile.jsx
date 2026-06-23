import axios from "axios";
import { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
    address: "",
  });

  const [edit, setEdit] = useState(false);

  useEffect(() => {
    const savedUser =
      JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3005/user/update/${user.email}`,
        user
      );

      alert(res.data.msg);

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      setEdit(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2 className="mb-4">
          My Profile
        </h2>

        <div className="mb-3">
          <label className="form-label fw-bold">
            Name
          </label>

          <input
            className="form-control"
            name="name"
            value={user.name}
            disabled={!edit}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">
            Email
          </label>

          <input
            className="form-control"
            name="email"
            value={user.email}
            disabled
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">
            Role
          </label>

          <input
            className="form-control"
            name="role"
            value={user.role}
            disabled={!edit}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-bold">
            Address
          </label>

          <input
            className="form-control"
            name="address"
            value={user.address}
            disabled={!edit}
            onChange={handleChange}
          />
        </div>

        {!edit ? (
          <button
            className="btn btn-primary"
            onClick={() => setEdit(true)}
          >
            Edit Profile
          </button>
        ) : (
          <button
            className="btn btn-success"
            onClick={updateProfile}
          >
            Update Profile
          </button>
        )}

      </div>
    </div>
  );
}

export default Profile;