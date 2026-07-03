"use client";

import Link from "next/link";

interface MobileNavProps {
  isOpen: boolean;
  items: { href: string; label: string }[];
  onClose: () => void;
}

export function MobileNav({ isOpen, items, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="border-t border-slate-200 bg-white md:hidden">
      <nav className="flex flex-col gap-2 px-4 py-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
