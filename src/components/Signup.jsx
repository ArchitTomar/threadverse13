import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Sparkles } from "lucide-react";
import AuthService from "../services/auth.service";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [successful, setSuccessful] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AuthService.register(name, email, password);
      setSuccessful(true);
      setMessage("Registration successful!");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setMessage(error.message || "Signup failed");
    }
  };

  return (
    // ... (keep existing UI)
    <form onSubmit={handleSubmit} className="...">
      {/* Existing fields */}
      {/* ... */}

      <button type="submit" className="...">Create Account</button>

      {/* New: Google Signup Option (same as login since OAuth handles) */}
      <div className="text-center mt-4">
        <a
          href="http://localhost:8080/oauth2/authorization/google"
          className="bg-red-600 text-white py-2 px-4 rounded-md inline-block"
        >
          Signup with Google
        </a>
      </div>

      {/* ... */}
    </form>
    // ...
  );
}