import React, { useState } from 'react';
import { ArrowLeft, MoreVertical } from 'lucide-react';

const STATE_OPTIONS = [
  { id: 'chat', label: 'Active Chat' },
  { id: 'loading', label: 'Loading State' },
  { id: 'empty', label: 'Empty State' },
  { id: 'error', label: 'Error State' },
];

export default function ChatHeader({ partner, status, onChangeStatus }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (id) => {
    onChangeStatus(id);
    setOpen(false);
  };

  return (
    <header className="shrink-0 w-full flex items-center justify-between gap-2 px-2.5 sm:px-5 py-2.5 sm:py-3 border-b border-[#EFE7DC] bg-white">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <button
          className="md:hidden p-1.5 rounded-full hover:bg-[#F3ECE1] shrink-0 cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F3DCE4] text-[#B03A64] text-xs sm:text-sm font-semibold flex items-center justify-center shrink-0">
          {partner.initial}
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="text-xs sm:text-sm font-semibold leading-tight truncate">
            {partner.name}
          </h1>
          <p className="text-[11px] sm:text-xs text-[#6E5D62] truncate">
            {partner.stage}
          </p>
        </div>
      </div>

      <div className="relative shrink-0">
        <button
          onClick={() => setOpen(!open)}
          className="p-1.5 sm:p-2 rounded-full hover:bg-[#F3ECE1] text-[#4A3B40] cursor-pointer"
          aria-label="Chat options"
        >
          <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {open && (
          <div className="absolute right-0 mt-1.5 w-40 sm:w-44 rounded-xl bg-white border border-[#E6DDD0] shadow-lg py-1.5 z-30 text-xs">
            <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8C7B80]">
              Preview State
            </p>
            {STATE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left px-3 py-2 hover:bg-[#F7F3EB] cursor-pointer flex items-center justify-between ${
                  status === opt.id ? 'text-[#B03A64] font-semibold' : 'text-[#2B2124]'
                }`}
              >
                <span>{opt.label}</span>
                {status === opt.id && <span className="w-1.5 h-1.5 rounded-full bg-[#B03A64]" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
