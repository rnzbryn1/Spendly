import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in user:", userCredential.user);
      setSuccess("Login Successful!");
      // TODO: Redirect to dashboard
    } catch (err) {
      console.error(err);
      setError("Credentials incorrect");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Spendly</h2>
      <p style={styles.subtitle}>Welcome back! Please login to continue.</p>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
      {error && <p style={styles.error}>{error}</p>}
      {success && <p style={styles.success}>{success}</p>}
    </div>
  );
}

const styles = {
    container: {
    width: "350px",
    padding: "30px 25px",
    textAlign: "center",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",

    // new properties to center both horizontally & vertically
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)"
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#4f46e5",
    marginBottom: "8px"
  },
  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px 15px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none",
    transition: "all 0.2s",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#4f46e5",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.2s, transform 0.1s",
  },
  error: {
    color: "#dc2626",
    marginTop: "10px",
    fontSize: "14px"
  },
  success: {
    color: "#16a34a",
    marginTop: "10px",
    fontSize: "14px"
  }
};

// Hover effect using inline JS
styles.button = {
  ...styles.button,
  ":hover": {
    backgroundColor: "#4338ca",
    transform: "translateY(-2px)"
  }
};

export default Login;