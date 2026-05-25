import React from "react";
import assets from "../../assets/assets";

function ChatInput({ input, setInput, sendMessage, sendImage, disabled }) {
  return (
    <div className={`shrink-0 flex gap-3 items-center p-3 border-t border-white/5 ${disabled ? "opacity-40 pointer-events-none" : ""}`}>

      <input
        type="file"
        hidden
        id="img"
        onChange={sendImage}
      />

      <label htmlFor="img" className="cursor-pointer">
        <img src={assets.gallery_icon} className="w-5" />
      </label>

      <input
        className="flex-1 bg-transparent outline-none text-white"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") sendMessage();
        }}
      />

      <button
        onClick={sendMessage}
        disabled={!input.trim()}
        className="px-4 py-2 bg-indigo-600 rounded-lg cursor-pointer hover:bg-indigo-700 transition-all"
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;