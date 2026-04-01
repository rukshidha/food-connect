import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    org: "",
    role: "Donor",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    city: "",
    address: "",
    foodType: "Veg", // ✅ Added
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    // Validation
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      alert("Please fill required fields!");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate user
    const exists = users.find((u) => u.email === form.email);
    if (exists) {
      alert("User already registered! Please login.");
      navigate("/login");
      return;
    }

    // Remove confirmPassword before saving
    const { confirmPassword, ...userData } = form;

    // Save user
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");

    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "420px" }}>
        <h3 className="text-center mb-3">📝 Register</h3>

        {/* Name */}
        <input
          name="name"
          className="form-control my-2"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        {/* Organization */}
        <input
          name="org"
          className="form-control my-2"
          placeholder="Organization / College"
          value={form.org}
          onChange={handleChange}
        />

        {/* Role */}
        <select
          name="role"
          className="form-control my-2"
          value={form.role}
          onChange={handleChange}
        >
          <option>Donor</option>
          <option>Receiver</option>
        </select>

        {/* Food Type */}
        <select
          name="foodType"
          className="form-control my-2"
          value={form.foodType}
          onChange={handleChange}
        >
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Both</option>
        </select>

        {/* Email */}
        <input
          name="email"
          className="form-control my-2"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          className="form-control my-2"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        {/* Confirm Password */}
        <input
          type="password"
          name="confirmPassword"
          className="form-control my-2"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        {/* Phone */}
        <input
          name="phone"
          className="form-control my-2"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        {/* City */}
        <input
          name="city"
          className="form-control my-2"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        {/* Address */}
        <input
          name="address"
          className="form-control my-2"
          placeholder="Full Address"
          value={form.address}
          onChange={handleChange}
        />

        <button className="btn btn-success mt-3 w-100" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;