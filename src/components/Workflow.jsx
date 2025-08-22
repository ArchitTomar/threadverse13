import React from "react";
import { Link } from "react-router-dom";
import { MailCheck, Zap, Inbox, CheckCircle, BarChart2 } from "lucide-react";

export function Workflow() {
  const steps = [
    {
      icon: <Inbox className="w-8 h-8 text-blue-400" />,
      title: "1. Connect Your Inbox",
      description: "Securely link your email account (Gmail, Outlook, etc.).",
    },
    {
      icon: <Zap className="w-8 h-8 text-purple-400" />,
      title: "2. AI Analyzes Emails",
      description: "Real-time prioritization, summarization, and categorization.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-green-400" />,
      title: "3. Smart Actions",
      description: "Edit sent emails, set reminders, or translate with one click.",
    },
    {
      icon: <BarChart2 className="w-8 h-8 text-yellow-400" />,
      title: "4. Track Productivity",
      description: "Metrics show time saved and inbox zero progress.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#0d0d0d] to-black py-20 px-4 md:px-10 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          How ThreadVerse Transforms Your Workflow
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12 text-lg">
          From chaotic inbox to AI-organized clarity in minutes.
        </p>

        {/* Step-by-Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-[#181818] border border-[#2e2e2e] rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-3 bg-gray-900 rounded-full mb-4 group-hover:bg-blue-900/30 transition">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar Visualization - Added mb-12 for spacing */}
        <div className="bg-[#181818] border border-[#2e2e2e] rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80] mb-12">
          <div className="flex justify-between mb-4 text-sm text-gray-300">
            <span>Before ThreadVerse</span>
            <span>After ThreadVerse</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-4 mb-6">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-4 rounded-full"
              style={{ width: "85%" }}
            ></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-400">2.5h</p>
              <p className="text-gray-400 text-sm">Daily Email Time</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-400">85%</p>
              <p className="text-gray-400 text-sm">Inbox Zero Rate</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400">10x</p>
              <p className="text-gray-400 text-sm">Faster Responses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">99%</p>
              <p className="text-gray-400 text-sm">Spam Blocked</p>
            </div>
          </div>
        </div>

        {/* CTA - Now has proper spacing above */}
        <div className="text-center">
          <Link to="/signup">
            <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-8 rounded-xl font-medium hover:shadow-[0_0_20px_#3b82f6] hover:scale-105 transition duration-300">
              <MailCheck className="w-5 h-5" />
              Connect Your Inbox Now
            </button>
          </Link>
          <p className="text-gray-500 text-sm mt-4">
            No credit card required. 30-second setup.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Workflow;