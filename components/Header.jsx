'use client';
import { Bell, CircleUserRound, Search, ChevronsLeftRight } from 'lucide-react';

export default function Header({ onToggleNav }) {
  return (
    <div className="sticky top-0 z-20 bg-white border-b border-gray-200">
      <div className="container h-16 flex items-center gap-3">
        {/* Лого */}
        <div className="text-xl font-semibold text-primary-700">TalkFlow&nbsp;X&nbsp;PMS</div>

        {/* Бутон за свиване/разгъване — между логото и менюто */}
        <button
          aria-label="Свиване/Разгъване на менюто"
          className="header-btn"
          onClick={onToggleNav}
          title="Свиване/Разгъване"
        >
          <ChevronsLeftRight className="w-5 h-5" />
        </button>

        {/* Търсачка (вдясно) */}
        <div className="ml-auto hidden md:flex items-center gap-2 px-3 h-10 rounded-xl border border-gray-300 bg-white">
          <Search className="w-4 h-4" />
          <input placeholder="Търси резервация или гост" className="bg-transparent outline-none w-64" />
        </div>

        {/* Камбанка + Профил само иконка */}
        <button className="header-btn" aria-label="Известия">
          <Bell className="w-5 h-5" />
        </button>
        <button className="header-btn" aria-label="Профил">
          <CircleUserRound className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
