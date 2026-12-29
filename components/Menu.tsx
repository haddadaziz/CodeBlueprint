"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/patterns", label: "Catalogue" },
  { href: "/categories/creational", label: "Creational" },
  { href: "/categories/structural", label: "Structural" },
  { href: "/categories/behavioral", label: "Behavioral" },
  { href: "/visualiseur-3d", label: "Visualiseur 3D" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav aria-label="Menu principal" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        className="rounded border border-ink px-4 py-2 font-medium lg:hidden"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Fermer" : "Menu"}
      </button>

      <ul
        id="menu"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-10 border-b border-line bg-white px-4 py-2 lg:static lg:flex lg:gap-6 lg:border-0 lg:p-0`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className="block py-3 underline-offset-8 hover:underline aria-[current=page]:font-bold aria-[current=page]:text-blueprint lg:py-2"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
