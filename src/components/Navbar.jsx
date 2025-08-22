import React from "react";
import { Link } from "react-router-dom";
import AuthService from "../services/auth.service";

export default function Navbar() {
  const currentUser = AuthService.getCurrentUser();

  const handleLogout = () => {
    AuthService.logout();
    window.location.reload();
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-gray-700 w-full bg-[#0f172a] text-white">
      <div className="px-4 mx-auto relative text-sm w-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center flex-shrink-0 space-x-6">
            <Link to="/" className="text-xl font-semibold tracking-tight">
              ThreadVerse
            </Link>
          </div>
          <div className="hidden lg:flex justify-center space-x-6 items-center">
            {currentUser ? (
              <>
                <span className="text-gray-300">{currentUser.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-cyan-500 to-blue-800 text-white py-2 px-4 rounded-md text-sm hover:brightness-110 hover:scale-105 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-cyan-500 to-blue-800 text-white py-2 px-4 rounded-md text-sm hover:brightness-110 hover:scale-105 transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}