import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, Sparkles } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <Link 
          to="/" 
          className="text-sm text-gray-300 hover:underline mb-4 inline-block"
        >
          &larr; Back to Home
        </Link>

        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-blue-400" />
            <h1 className="text-3xl font-bold">Join ThreadVerse</h1>
          </div>
          <p className="text-gray-400">AI-powered email management for modern professionals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="bg-[#1e293b] shadow-md border border-[#2e2e2e] rounded-2xl p-8 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]">
            <h2 className="text-xl font-semibold mb-2">Create Your Account</h2>
            <p className="text-gray-400 mb-6">Get started with smarter email management</p>

            <div className="mb-4">
              <label className="block text-sm mb-1 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-400" />
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full p-3 bg-[#334155] border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder:text-gray-400"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm mb-1 flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full p-3 bg-[#334155] border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder:text-gray-400"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-1 flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-400" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-3 bg-[#334155] border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder:text-gray-400"
                required
                minLength="8"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:shadow-[0_0_15px_#3b82f6] transition-all"
            >
              Create Account
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-400 hover:underline">
                Log in instead
              </Link>
            </p>
          </form>

          {/* Benefits Section */}
          <div className="bg-[#1e293b] shadow-md border border-[#2e2e2e] rounded-2xl p-8 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <span className="text-blue-400 mr-2">✨</span> Why Join ThreadVerse?
            </h2>

            <div className="space-y-6">
              <div>
                <p className="text-lg font-semibold">AI-Powered Email Management</p>
                <p className="text-sm text-gray-400">
                  Automatically prioritize, summarize, and organize your inbox
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">Post-Send Editing</p>
                <p className="text-sm text-gray-400">
                  Correct mistakes in sent emails within a grace period
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">Multilingual Support</p>
                <p className="text-sm text-gray-400">
                  Seamlessly translate emails in real-time
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#334155] rounded-xl">
              <p className="text-sm text-gray-300">
                <strong>Enterprise-grade security:</strong>{' '}
                All data is encrypted with AES-256 and processed securely in the cloud.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-[#334155] rounded-lg">
                <p className="text-2xl font-bold text-blue-400">2.5x</p>
                <p className="text-xs text-gray-400">Productivity</p>
              </div>
              <div className="p-3 bg-[#334155] rounded-lg">
                <p className="text-2xl font-bold text-purple-400">99%</p>
                <p className="text-xs text-gray-400">Spam Blocked</p>
              </div>
              <div className="p-3 bg-[#334155] rounded-lg">
                <p className="text-2xl font-bold text-green-400">85%</p>
                <p className="text-xs text-gray-400">Inbox Zero</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}