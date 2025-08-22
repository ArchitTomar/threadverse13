import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MailList from "./MailList";
import MailViewer from "./MailViewer";
import ComposeModal from "./ComposeModal";

export default function Inbox() {
  const [selectedMail, setSelectedMail] = useState(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-row">
      <Sidebar />
      <div className="flex-1 max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Inbox</h1>
        <div className="bg-[#1e293b] rounded-lg shadow-lg overflow-hidden">
          <Topbar onCompose={() => setIsComposeOpen(true)} />
          <div className="flex flex-col md:flex-row gap-6 p-6">
            <MailList label="inbox" onSelect={setSelectedMail} />
            <MailViewer mail={selectedMail} />
          </div>
        </div>
        {isComposeOpen && <ComposeModal onClose={() => setIsComposeOpen(false)} />}
      </div>
    </div>
  );
}