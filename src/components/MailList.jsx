import { useEffect, useState } from "react";
import MailCard from "./MailCard";

export default function MailList({ onSelect, label = "inbox" }) {
  const [mails, setMails] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/gmail/messages?label=${label}`, {
      credentials: "include",
    })
      .then((r) => r.json())
      .then((data) => setMails(data))
      .catch((error) => console.error(`Failed to fetch ${label} mails:`, error));
  }, [label]);

  const handleSelect = (m) => {
    setActiveId(m.id);
    onSelect(m);
  };

  return (
    <div className="w-full md:w-1/3 bg-[#1e293b] p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-4">Emails</h2>
      <div className="space-y-4">
        {mails.length > 0 ? (
          mails.map((m) => (
            <MailCard
              key={m.id}
              mail={m}
              selected={m.id === activeId}
              onSelect={handleSelect}
            />
          ))
        ) : (
          <div className="text-center text-gray-400 py-4">No emails found.</div>
        )}
      </div>
    </div>
  );
}