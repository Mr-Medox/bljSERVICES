"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  FolderKanban,
  Package,
  MessageSquare,
  ListTodo,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Tasks", href: "/admin/tasks", icon: ListTodo },
  { name: "Projects", href: "/admin/projects", icon: FolderKanban },
  { name: "Packs", href: "/admin/packs", icon: Package },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950 border-t border-white/10">
      <div className="flex items-center justify-around px-2 py-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[60px]",
                isActive
                  ? "bg-white text-black"
                  : "text-gray-400"
              )}
            >
              <item.icon size={20} />
              <span className="text-xs font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
