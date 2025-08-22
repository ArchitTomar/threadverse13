import { NavLink } from "react-router-dom";
import { InboxIcon, Send, FilePlus, Trash2, Star } from "lucide-react";

const links = [
  { label: "Inbox", to: "/inbox", icon: <InboxIcon size={18} /> },
  { label: "Sent", to: "/sent", icon: <Send size={18} /> },
  { label: "Drafts", to: "/drafts", icon: <FilePlus size={18} /> },
  { label: "Spam", to: "/spam", icon: <Star size={18} /> },
  { label: "Trash", to: "/trash", icon: <Trash2 size={18} /> },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-56 bg-zinc-900 text-zinc-200 flex flex-col border-r border-zinc-800">
      <h1 className="text-2xl font-bold px-4 py-6">ThreadVerse</h1>
      <nav className="flex-1 space-y-1">
        {links.map(({ label, to, icon }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 rounded-lg transition-colors ${
                isActive ? "bg-zinc-800 text-white" : "hover:bg-zinc-800 text-zinc-400"
              }`
            }
          >
            {icon}
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}