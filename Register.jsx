import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const log = () => {
    setError("");
    setSuccess("");

    // validation
    if (email.trim() === "" || password.trim() === "") {
      setError("Email and Password required!");
      return;
    }

    // success
    setSuccess("Login Successful ✔");

    // redirect after 1 sec
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h1 style={styles.h1}>Login</h1>

        <p style={styles.sub}>
          Don't have an account? <span style={styles.link}>Register</span>
        </p>

        {/* EMAIL */}
          <input
          style={styles.input}
          type="text"
          placeholder="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <label style={styles.label}>Password</label>
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ERROR */}
        {error && <p style={styles.error}>{error}</p>}

        {/* SUCCESS */}
        {success && <p style={styles.success}>{success}</p>}

        <p style={styles.forgot}>
          Forgot Password? <span style={styles.link}>Reset Password</span>
        </p>

        <button style={styles.btn} onClick={log}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  bg: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    fontFamily: "Arial",
  },

  card: {
    width: "380px",
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },

  h1: {
    textAlign: "center",
    marginBottom: "10px",
  },

  sub: {
    textAlign: "center",
    fontSize: "13px",
    marginBottom: "15px",
  },

  label: {
    display: "block",
    marginTop: "10px",
    fontSize: "14px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    border: "1px solid red",
    borderRadius: "6px",
    outline: "none",
  },

  error: {
    color: "red",
    fontSize: "12px",
    marginTop: "10px",
  },

  success: {
    color: "green",
    fontSize: "12px",
    marginTop: "10px",
  },

  forgot: {
    fontSize: "12px",
    marginTop: "10px",
  },

  link: {
    color: "blue",
    cursor: "pointer",
  },

  btn: {
    width: "100%",
    marginTop: "15px",
    padding: "10px",
    background: "#1e90ff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Login;