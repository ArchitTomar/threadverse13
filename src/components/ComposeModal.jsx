import { X } from "lucide-react";
import { useState } from "react";

export default function ComposeModal({ onClose }) {
  const [form, setForm] = useState({ to: "", subject: "", body: "", scheduleTime: "", templateType: "" });
  const [loading, setLoading] = useState(false);

  const sendMail = async () => {
    setLoading(true);
    try {
      const url = form.scheduleTime ? "/api/gmail/schedule" : "/api/gmail/send";
      const response = await fetch(`http://localhost:8080${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });
      if (response.ok) onClose();
      else throw new Error("Failed to send/schedule email");
    } catch (error) {
      console.error("Error:", error);
      alert("Error sending/scheduling email. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const loadTemplate = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/gmail/generate-template", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: form.templateType }),
        credentials: "include",
      });
      const template = await response.text();
      setForm({ ...form, body: template });
    } catch (error) {
      console.error("Error:", error);
      alert("Error loading template. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="w-full max-w-3xl bg-zinc-900 rounded-lg shadow-xl">
        <header className="flex items-center justify-between px-6 py-3 border-b border-zinc-800">
          <h3 className="text-lg font-semibold text-white">New Message</h3>
          <button onClick={onClose}><X size={20} className="text-zinc-400 hover:text-zinc-200" /></button>
        </header>
        <div className="p-6 space-y-3">
          <input
            placeholder="To"
            value={form.to}
            onChange={(e) => setForm({ ...form, to: e.target.value })}
            className="w-full bg-zinc-800 rounded-md px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full bg-zinc-800 rounded-md px-3 py-2 text-sm text-white"
          />
          <textarea
            placeholder="Write your email..."
            rows={10}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className="w-full bg-zinc-800 rounded-md px-3 py-2 text-sm text-white resize-none"
          />
          <div className="flex gap-4">
            <select
              value={form.templateType}
              onChange={(e) => setForm({ ...form, templateType: e.target.value })}
              className="bg-zinc-800 text-white p-2 rounded"
            >
              <option value="">Select Template</option>
              <option value="internship">Internship Application</option>
              <option value="hr">HR Inquiry</option>
            </select>
            <button
              onClick={loadTemplate}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-500 disabled:bg-gray-400"
              disabled={loading || !form.templateType}
            >
              {loading ? "Loading..." : "Load AI Template"}
            </button>
          </div>
          <input
            type="datetime-local"
            value={form.scheduleTime}
            onChange={(e) => setForm({ ...form, scheduleTime: e.target.value })}
            className="w-full bg-zinc-800 rounded-md px-3 py-2 text-sm text-white"
          />
          <button
            onClick={sendMail}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-md disabled:bg-gray-400"
            disabled={loading || !form.to || !form.subject || !form.body}
          >
            {loading ? "Sending..." : form.scheduleTime ? "Schedule" : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}