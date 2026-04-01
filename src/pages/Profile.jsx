import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser || null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...storedUser });

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setFormData({ ...user }); // reset form if cancel
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem("user", JSON.stringify(formData));
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <h3>No user logged in ❌</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <h3>👤 Profile</h3>
        </div>

        {isEditing ? (
          <div className="profile-edit-form">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
            />
            <input
              type="text"
              name="org"
              value={formData.org}
              onChange={handleChange}
              placeholder="Organization"
            />
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Role"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
            />
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </div>
        ) : (
          <div className="profile-details">
            <p><b>👤Name:</b> {user.name}</p>
            <p><b>🏢 Organization:</b> {user.org}</p>
            <p><b>💼 Role:</b> {user.role}</p>
            <p><b>✉️ Email:</b> {user.email}</p>
            <p><b>📞 Phone:</b> {user.phone}</p>
            <p><b>🌆City:</b> {user.city}</p>
            <p><b>🏠Address:</b> {user.address}</p>
          </div>
        )}

        <div className="profile-actions">
          <button className="profile-btn-edit" onClick={isEditing ? handleEditToggle : handleEditToggle}>
            {isEditing ? "Cancel ✖️" : "Edit ✏️"}
          </button>

          {isEditing && (
            <button className="profile-btn-edit" onClick={handleSave}>
              Save 💾
            </button>
          )}

          <button className="profile-btn-logout" onClick={handleLogout}>
            Logout 🚪
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;