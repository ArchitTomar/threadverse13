import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, Sparkles } from "lucide-react";
import AuthService from "../services/auth.service";

export default function Login() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Handle OAuth redirect
    if (location.search.includes("code=")) {
      AuthService.fetchUserAfterOAuth().then((user) => {
        if (user) navigate("/inbox");
      });
    }
  }, [location, navigate]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="text-sm text-gray-300 hover:underline mb-4 inline-block">
          &larr; Back to Home
        </Link>

        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-blue-400" />
            <h1 className="text-3xl font-bold">Welcome Back</h1>
          </div>
          <p className="text-gray-400">Sign in to your ThreadVerse account</p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-[#1e293b] shadow-md border border-[#2e2e2e] rounded-2xl p-8 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]">
            {message && (
              <div className="mb-4 p-3 bg-red-900/30 text-red-300 rounded-lg text-sm">
                {message}
              </div>
            )}

            {/* Google Login Option (main focus since custom login is removed) */}
            <div className="text-center mt-4">
              <a
                href="http://localhost:8080/oauth2/authorization/google"
                className="bg-red-600 text-white py-2 px-4 rounded-md inline-block"
              >
                Login with Google
              </a>
            </div>

            <p className="text-center text-xs text-gray-400 mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-blue-400 hover:underline">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}