import React, { useState } from "react";

export default function MailViewer({ mail }) {
  const [summary, setSummary] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/gmail/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailBody: mail.bodyHtml || "" }),
        credentials: "include",
      });
      const data = await response.text();
      setSummary(data);
    } catch (error) {
      setSummary("Error summarizing email. Please try again.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/gmail/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailBody: mail.bodyHtml || "", targetLanguage: language }),
        credentials: "include",
      });
      const data = await response.text();
      setTranslated(data);
    } catch (error) {
      setTranslated("Error translating email. Please try again.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!mail) {
    return (
      <div className="w-full md:w-2/3 bg-[#1e293b] p-6 rounded-lg shadow-md text-gray-400">
        Select an email to view.
      </div>
    );
  }

  return (
    <div className="w-full md:w-2/3 bg-[#1e293b] p-6 rounded-lg shadow-md">
      <div className="border-b border-gray-700 pb-4 mb-4">
        <h2 className="text-xl font-semibold text-white">{mail.subject || "(No Subject)"}</h2>
        <div className="text-sm text-gray-400 mt-2">
          From: {mail.from?.split("<")[0].trim() || "Unknown"} |{" "}
          {mail.time ? new Date(mail.time).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "N/A"}
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <button
          onClick={handleSummarize}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 disabled:bg-gray-400"
          disabled={loading || !mail.bodyHtml}
        >
          {loading ? "Summarizing..." : "Summarize"}
        </button>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded"
          disabled={loading}
        >
          <option>English</option>
          <option>Spanish</option>
          <option>French</option>
        </select>
        <button
          onClick={handleTranslate}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 disabled:bg-gray-400"
          disabled={loading || !mail.bodyHtml}
        >
          {loading ? "Translating..." : "Translate"}
        </button>
      </div>
      {summary && (
        <div className="mb-4 p-4 bg-gray-800 rounded">
          <h3 className="text-lg font-semibold">Summary:</h3>
          <p className="text-gray-300">{summary}</p>
        </div>
      )}
      {translated && (
        <div className="mb-4 p-4 bg-gray-800 rounded">
          <h3 className="text-lg font-semibold">Translated:</h3>
          <p className="text-gray-300">{translated}</p>
        </div>
      )}
      <div className="text-gray-300 prose max-w-none break-words" dangerouslySetInnerHTML={{ __html: mail.bodyHtml || "<p>No content</p>" }} />
    </div>
  );
}