import React from 'react';
import { Home, Users, MessageCircle, User, Infinity as InfinityIcon } from 'lucide-react';

const MENU_ITEMS = [
  { icon: Home, label: 'Home', active: false },
  { icon: Users, label: 'Connections', active: false },
  { icon: InfinityIcon, label: 'Setu Guide', active: false },
  { icon: MessageCircle, label: 'Chat', active: true },
  { icon: User, label: 'Profile', active: false },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-56 shrink-0 flex-col justify-between border-r border-[#E8DFD3] bg-[#FDFBF7] p-4">
      <div>
        <div className="mb-6 px-2">
          <h2 className="text-base font-bold text-[#B03A64]">Sambandh Setu</h2>
          <p className="text-[11px] text-[#7A686D]">Find with purpose. Connect with trust.</p>
        </div>

        <nav className="space-y-1 text-sm">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition ${
                item.active
                  ? 'bg-[#B03A64] text-white font-medium'
                  : 'text-[#4A3B40] hover:bg-[#F3ECE1]'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </nav>
      </div>

      <p className="text-[11px] text-center text-[#8C7B80] px-2 leading-relaxed">
        Meaningful connections begin with shared values.
      </p>
    </aside>
  );
}
