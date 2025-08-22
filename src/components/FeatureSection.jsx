import React from "react";

const features = [
  "AI-Powered Summarization: Extract key points from lengthy emails instantly.",
  "Smart Prioritization: Automatically categorize emails by urgency and importance.",
  "Post-Send Editing: Correct mistakes in sent emails within a time window.",
  "Multilingual Translation: Break language barriers with real-time translation.",
  "Voice Commands: Hands-free email control with AI voice assistant.",
  "Security Shield: AI-driven phishing detection and spam filtering."
];

const FeatureSection = () => {
  return (
    <section id="features" className="bg-gradient-to-b from-[#0d0d0d] to-black py-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-14">
          Transform Your Email Workflow
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#181818] border border-[#2e2e2e] rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_15px_#4ade80] hover:border-[#4ade80]"
            >
              <div className="text-blue-400 text-2xl mb-3">
                {index === 0 ? "✉️" : 
                 index === 1 ? "🔝" : 
                 index === 2 ? "✏️" : 
                 index === 3 ? "🌍" : 
                 index === 4 ? "🎤" : "🛡️"}
              </div>
              <p className="text-gray-300 font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;