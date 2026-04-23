import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password
      });
      alert("Registered");
      window.location = "/";
    } catch {
      alert("Error");
    }
  };

  return (
    <div>
      <h2>Register Page</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />

      <button onClick={register}>Register</button>
    </div>
  );
}
