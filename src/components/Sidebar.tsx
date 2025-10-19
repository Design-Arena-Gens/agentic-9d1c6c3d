"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusSquare, Library } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/research", label: "Research", icon: Search },
  { href: "/create", label: "Create", icon: PlusSquare },
  { href: "/library", label: "Library", icon: Library },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">Digital Agent</h1>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100 ${
                  pathname === item.href ? "bg-gray-200 font-semibold" : ""
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
