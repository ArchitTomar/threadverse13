import { Plus } from "lucide-react";

export default function Topbar({ onCompose }) {
  return (
    <div className="bg-[#2d3748] p-4 flex justify-between items-center rounded-t-lg">
      <input
        type="text"
        placeholder="Search emails..."
        className="w-full max-w-xs bg-[#3a4557] text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={onCompose}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500 transition flex items-center gap-2"
      >
        <Plus size={18} /> Compose
      </button>
    </div>
  );
}