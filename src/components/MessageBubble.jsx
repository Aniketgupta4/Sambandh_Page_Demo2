import React from 'react';
import { CheckCheck } from 'lucide-react';

export default function MessageBubble({ msg, partnerInitial }) {
  const isMe = msg.sender === 'me';

  return (
    <div className={`w-full flex items-end gap-1.5 sm:gap-2 min-w-0 ${isMe ? 'justify-end' : 'justify-start'}`}>
      {!isMe && (
        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F3DCE4] text-[#B03A64] text-[11px] sm:text-xs font-semibold flex items-center justify-center shrink-0 mb-0.5">
          {partnerInitial}
        </div>
      )}

      <div
        className={`min-w-0 max-w-[82%] sm:max-w-[68%] px-3 sm:px-3.5 py-2 rounded-2xl text-xs sm:text-sm leading-relaxed ${
          isMe
            ? 'bg-[#B03A64] text-white rounded-br-sm'
            : 'bg-[#F8F5F0] border border-[#EAE2D6] text-[#2B2124] rounded-bl-sm'
        }`}
      >
        <p className="break-words whitespace-pre-wrap">{msg.text}</p>
        <div
          className={`flex items-center justify-end gap-1 text-[10px] mt-1 ${
            isMe ? 'text-white/80' : 'text-[#8C7B80]'
          }`}
        >
          <span>{msg.time}</span>
          {isMe && <CheckCheck className="w-3 h-3 shrink-0" />}
        </div>
      </div>
    </div>
  );
}
