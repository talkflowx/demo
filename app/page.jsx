'use client';
import { useState } from 'react';
import Header from '../components/Header';
import SideNav from '../components/SideNav';

export default function Page() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <main className="min-h-screen">
      <Header onToggleNav={() => setCollapsed(v => !v)} />
      <div className="container flex gap-4 py-6">
        <SideNav collapsed={collapsed} />
        <section className="flex-1">
          <h1 className="text-2xl font-semibold mb-4">Календар (демо)</h1>
          <div className="card p-6">
            <p className="text-gray-700">
              Горна лента + ляво меню са позиционирани както искаш: търсачка, камбанка, профил (само иконка),
              двойна стрелка за свиване/разгъване между логото и менюто. Всички текстове са на български.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
