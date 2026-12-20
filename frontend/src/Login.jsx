
import React, { useState } from "react";
import "./Login.css";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8081/admin/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert("Login successful!");
            console.log(data);

            onLoginSuccess(data);
        } else {
            alert(data.message || "Login failed!");
        }

    } catch (error) {
        console.error("Login error:", error);
        alert("Cannot connect to server!");
    }
};

  return (
    <div className="login-container">
      <form
  className="login-form"
  onSubmit={(e) => {
    e.preventDefault();
    handleLogin();
  }}
>
        <h1>Admin Login</h1>
        <p>Sign in to access your dashboard</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
    Login
</button>
      </form>
    </div>
  );
}

export default Login;
