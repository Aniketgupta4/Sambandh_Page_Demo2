import React from 'react';
import { Send } from 'lucide-react';

export default function ChatInput({ value, onChange, onSend, disabled, onFocus }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSend();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 w-full px-2.5 sm:px-5 py-2 sm:py-2.5 border-t border-[#EFE7DC] bg-[#FDFBF7]"
    >
      <div className="flex items-center gap-2 w-full max-w-3xl mx-auto min-w-0">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          placeholder="Type a message..."
          disabled={disabled}
          className="min-w-0 w-full flex-1 bg-white border border-[#E2D6C8] focus:border-[#B03A64] focus:outline-none rounded-full px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-[#2B2124] placeholder:text-[#9A898E] disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!value.trim() || disabled}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#B03A64] hover:bg-[#962E53] disabled:bg-[#D8C7CE] text-white flex items-center justify-center transition shrink-0 cursor-pointer"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
