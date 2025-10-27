'use client';
import { CalendarDays, Settings, UsersRound, Phone, Hotel, ListChecks } from 'lucide-react';

const items = [
  { icon: Hotel, label: 'Наличности и цени' },
  { icon: CalendarDays, label: 'Резервации' },
  { icon: ListChecks, label: 'Почистване и задачи' },
  { icon: UsersRound, label: 'Гости' },
  { icon: Phone, label: 'Обаждания' },
  { icon: Settings, label: 'Настройки' }
];

export default function SideNav({ collapsed }) {
  return (
    <aside className={`bg-white border border-gray-200 rounded-2xl p-2 ${collapsed ? 'w-16' : 'w-56'} transition-all duration-150`}>
      <nav className="py-1">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 px-3 h-10 hover:bg-gray-50 rounded-lg cursor-pointer">
            <Icon className="w-5 h-5 text-gray-700" />
            {!collapsed && <span className="text-sm">{label}</span>}
          </div>
        ))}
      </nav>
    </aside>
  );
}
