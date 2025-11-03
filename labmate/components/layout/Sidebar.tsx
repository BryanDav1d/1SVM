"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: "🏠" },
  { name: "Experimentos", href: "/dashboard/experiments", icon: "🧪" },
  { name: "Inventario", href: "/dashboard/inventory", icon: "📦" },
  { name: "Calculadora", href: "/dashboard/calculator", icon: "🧮" },
  { name: "Alertas", href: "/dashboard/alerts", icon: "🔔" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-700">LabMate</h1>
        <p className="text-xs text-gray-500 mt-1">Gestión de Laboratorio</p>
      </div>

      <nav className="px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive
                  ? "bg-primary-100 text-primary-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
