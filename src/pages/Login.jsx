import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedUser, setLoggedUser] = useState(null); // ✅ store logged user

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!validUser) {
      alert("Invalid email or password!");
      return;
    }

    // Save logged-in user
    localStorage.setItem("user", JSON.stringify(validUser));

    // Show details on screen
    setLoggedUser(validUser);

    alert("Login successful!");

    // Redirect after 1.5 sec (so user can see details briefly)
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "380px" }}>
        <h3 className="text-center mb-3">🔐 Login</h3>

        <input
          className="form-control my-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary mt-3 w-100" onClick={handleLogin}>
          Login
        </button>

        {/* ✅ SHOW USER DETAILS AFTER LOGIN */}
        {loggedUser && (
          <div className="mt-4 border-top pt-3">
            <h5 className="text-center">👤 User Details</h5>

            <p>👤 <b>Name:</b> {loggedUser.name}</p>
            <p>🏢 <b>Organization:</b> {loggedUser.org || "-"}</p>
            <p>🎭 <b>Role:</b> {loggedUser.role || "-"}</p>
            <p>📧 <b>Email:</b> {loggedUser.email}</p>
            <p>📞 <b>Phone:</b> {loggedUser.phone || "-"}</p>
            <p>📍 <b>City:</b> {loggedUser.city || "-"}</p>
            <p>🏠 <b>Address:</b> {loggedUser.address || "-"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;