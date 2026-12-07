import { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Enter your name.");
      return;
    }
    onLogin(trimmed);
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <h1>Campus Complaints</h1>
        <p className="muted">Sign in with your name to file or follow a complaint.</p>

        <label className="field">
          <span>Student name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            autoFocus
          />
          {error && <span className="error">{error}</span>}
        </label>

        <button className="btn primary block" type="submit" style={{ marginTop: 18 }}>
          Continue
        </button>
      </form>
    </div>
  );
}
