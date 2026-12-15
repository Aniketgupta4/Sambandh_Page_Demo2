import React from 'react';
import { Infinity as InfinityIcon, ChevronRight } from 'lucide-react';

export default function ConnectionBanner() {
  return (
    <div className="w-full p-2.5 sm:p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
      <div className="flex items-start gap-2 min-w-0">
        <InfinityIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#B03A64] shrink-0 mt-0.5" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#2B2124] break-words">
            You&apos;re connected
          </p>
          <p className="text-[11px] text-[#6E5D62] break-words">
            Continue your Setu journey together at your own pace.
          </p>
        </div>
      </div>

      <button className="w-full sm:w-auto justify-center shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#E2D6C8] hover:border-[#B03A64] text-[#2B2124] hover:text-[#B03A64] text-xs font-medium transition cursor-pointer">
        <span>View Journey</span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
      </button>
    </div>
  );
}
