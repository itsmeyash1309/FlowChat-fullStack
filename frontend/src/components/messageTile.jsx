import React from "react";

function MessageTile({ message, isOwn }) {
  let formattedTime = "";
  if (message?.createdAt) {
    try {
      const date = new Date(message.createdAt);
      if (!isNaN(date.getTime())) {
        formattedTime = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    } catch {
      formattedTime = "";
    }
  }

  return (
    <div
      className={`w-fit max-w-[70%] p-3 rounded-2xl m-1.5 shadow-sm break-words whitespace-pre-wrap ${
        isOwn
          ? "bg-blue-600 text-white rounded-br-xs"
          : "bg-neutral-800 text-neutral-100 rounded-bl-xs border border-neutral-700/60"
      }`}
    >
      <p className="text-sm leading-relaxed">{message?.text}</p>
      {formattedTime && (
        <p
          className={`text-[10px] mt-1 text-right ${
            isOwn ? "text-blue-200" : "text-neutral-400"
          }`}
        >
          {formattedTime}
        </p>
      )}
    </div>
  );
}

export default MessageTile;