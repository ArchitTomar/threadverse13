import React from "react";
import { Link } from "react-router-dom";
import { Mail, Sparkles } from "lucide-react";

export default function Herosection() {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20 px-4 text-white bg-gradient-to-b from-black to-[#0a0a0a]">
      <h1 className="text-4xl sm:text-4xl lg:text-6xl text-center tracking-tight font-extrabold">
        Revolutionize Your Inbox with AI-Driven Email Intelligence.
      </h1>
      <p className="mt-8 text-lg text-center text-gray-400 max-w-xl leading-relaxed">
        Summarize, prioritize, and automate your inbox with AI. Spend less time on email and more on what matters.
      </p>
      <div className="flex justify-center mt-10 gap-6 flex-wrap">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl text-base font-medium shadow-lg hover:shadow-[0_0_20px_#3b82f6] hover:scale-105 transition-transform duration-300"
        >
          <Sparkles className="w-5 h-5" />
          Try Inthread Free
        </Link>
        <a
          href="#features"
          className="bg-[#181818] border border-[#2e2e2e] rounded-2xl p-3 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]"
        >
          <Mail className="w-5 h-5 inline mr-2" />
          See Features
        </a>
      </div>
    </div>
  );
}