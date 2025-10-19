"use client";
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const title = pathname.split('/').filter(Boolean).pop() || 'Home';
  
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8">
      <h2 className="text-2xl font-semibold text-gray-800 capitalize">{title}</h2>
    </header>
  );
}
