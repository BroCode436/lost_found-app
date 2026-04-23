import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password
      });
      localStorage.setItem("token", res.data.token);
      window.location = "/dashboard";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />

      <button onClick={login}>Login</button>

      <p onClick={() => window.location="/register"}>Go to Register</p>
    </div>
  );
}

