import { Mail, CheckCircle, Clock } from "lucide-react";

export default function MailCard({ mail, selected, onSelect }) {
  const isUnread = !mail.isRead; // Assuming isRead is set by the backend
  const preview = mail.preview || mail.bodyHtml?.substring(0, 50) + "...";

  return (
    <div
      onClick={() => onSelect(mail)}
      className={`bg-[#2d3748] p-3 rounded-lg shadow hover:shadow-lg hover:bg-[#3a4557] transition-all duration-200 cursor-pointer ${
        selected ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Status Icon */}
        <div className="flex-shrink-0">
          {isUnread ? (
            <Mail className="text-blue-400" size={18} />
          ) : (
            <CheckCircle className="text-gray-500" size={18} />
          )}
        </div>
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className={`text-sm font-medium truncate ${isUnread ? "text-white" : "text-gray-300"}`}>
            {mail.subject || "(No Subject)"}
          </div>
          <div className="text-xs text-gray-400 truncate">{preview}</div>
        </div>
        {/* Date */}
        <div className="text-xs text-gray-500">
          {mail.time ? new Date(mail.time).toLocaleDateString() : "N/A"}
        </div>
      </div>
    </div>
  );
}