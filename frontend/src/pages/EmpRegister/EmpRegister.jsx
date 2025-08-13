import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmpRegister = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    skill: "", // <-- Add skill to state
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      // Use the backend's base URL
      const res = await axios.post("http://localhost:4000/api/employee/register", {
        name: form.name,
        ph: form.phone,
        email: form.email,
        password: form.password,
        skill: form.skill, // <-- Send skill to backend
      });
      if (res.data.success) {
        setMessage("Registration successful!");
        setForm({ name: "", phone: "", email: "", password: "", skill: "" });
        navigate("/");
      } else {
        setMessage(res.data.message || "Registration failed.");
      }
    } catch (err) {
      setMessage("Error registering employee.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 24, background: "#fff", borderRadius: 8, boxShadow: "0 0 10px #eee" }}>
      <h2>Employee Registration</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            pattern="[0-9]{10,15}"
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>
        <div style={{ marginBottom: 16 }}>

          <label>Skill</label>
          <select
            type="text"
            name="skill"
            value={form.skill}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          >
            <option value="Automobile-Repair">Automobile-Repair</option>
            <option value="Carpentary">Carpentary</option>
            <option value="House-Cleaning">House-Cleaning</option>
            <option value="Laundary">Laundary</option>
            <option value="Electrician">Electrician</option>
            <option value="Plumber">Plumber</option>
            <option value="Painter">Painter</option>
            <option value="Gardner">Gardner</option>
          </select>
        </div>
        <button type="submit" style={{ width: "100%", padding: 10, background: "#007bff", color: "#fff", border: "none", borderRadius: 4 }}>
          Register
        </button>
      </form>
      {message && <p style={{ marginTop: 16, color: "red" }}>{message}</p>}
    </div>
  );
};

export default EmpRegister;