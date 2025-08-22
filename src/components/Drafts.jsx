import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MailList from "./MailList";
import MailViewer from "./MailViewer";
import ComposeModal from "./ComposeModal";

export default function Drafts() {
  const [selectedMail, setSelectedMail] = useState(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  return (
    <div className="flex h-screen text-white bg-[#0f172a]">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Topbar onCompose={() => setIsComposeOpen(true)} />
        <div className="flex flex-1 overflow-hidden">
          <MailList label="drafts" onSelect={setSelectedMail} />
          <MailViewer mail={selectedMail} />
        </div>
      </div>
      {isComposeOpen && <ComposeModal onClose={() => setIsComposeOpen(false)} />}
    </div>
  );
}