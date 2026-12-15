import React from 'react';
import { Infinity as InfinityIcon, Calendar, ChevronRight } from 'lucide-react';

export default function OverviewPanel({ partner }) {
  return (
    <aside className="hidden lg:block lg:w-64 shrink-0 space-y-3">
      <div className="bg-white border border-[#E8DFD3] rounded-2xl p-4 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-[#2B2124]">Connection overview</h3>
          <p className="text-[11px] text-[#1E6B52] flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E6B52]" />
            Connected
          </p>
        </div>

        <div className="pt-2 border-t border-[#F1EAE0] space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#4A3B40] font-medium">
              <InfinityIcon className="w-4 h-4 text-[#B03A64]" />
              Setu Journey
            </span>
            <span className="text-[#6E5D62] flex items-center gap-0.5">
              Discuss <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#4A3B40] font-medium">
              <Calendar className="w-4 h-4 text-[#B03A64]" />
              Connected on
            </span>
            <span className="text-[#6E5D62]">{partner.connectedOn}</span>
          </div>
        </div>
      </div>

      <div className="bg-[#EFF7F3] border border-[#CFE5DA] rounded-2xl p-3.5 text-[11px] text-[#1E5240] leading-relaxed">
        Both partners must confirm stage completion before moving forward.
      </div>
    </aside>
  );
}
