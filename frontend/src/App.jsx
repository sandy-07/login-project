
import { useState } from "react";
import "./App.css";

function App() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage(data.message);

      if (isRegister) {
        setIsRegister(false);
        setPassword("");
      } else {
        localStorage.setItem("token", data.token);
      }

    } catch (error) {
      setMessage(error.message || "Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2 className="logo">MY APPLICATION</h2>

        <h1>
          {isRegister ? "Create Account" : "Welcome Back"}
        </h1>

        <p className="subtitle">
          {isRegister
            ? "Register your account"
            : "Login to your account"}
        </p>

        <form onSubmit={handleSubmit}>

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
            minLength={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegister
              ? "Register"
              : "Login"}
          </button>

        </form>

        {message && (
          <p className="message">{message}</p>
        )}

        <p className="switch">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
            }}
          >
            {isRegister ? " Login" : " Register"}
          </span>
        </p>

      </div>

    </div>
  );
}

export default App;
