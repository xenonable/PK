"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Home, Plus, RefreshCcw } from "lucide-react";
import { MdQuiz } from "react-icons/md";
import { SiAboutdotme } from "react-icons/si";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

export default function Navbar(): React.ReactElement {
  const pathname: string = usePathname() ?? "/";

  const items: NavItem[] = [
    { href: "/", label: "Refresh", icon: RefreshCcw },
    { href: "/home", label: "Home", icon: Home},
    { href: "/home/quiz", label: "Quiz", icon: MdQuiz },
    { href: "/home/about", label: "Profile", icon: SiAboutdotme },
  ];

  const isActive = (href: string): boolean => {
    // Root must match exactly
    if (href === "/") return pathname === "/";
    // Otherwise match prefix so '/home' matches '/home/course', '/home/quiz', etc.
    return pathname.startsWith(href);
  };

  return (
    <nav
      role="navigation"
      aria-label="Bottom navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md backdrop-blur-xl bg-white/30 border border-white/40 shadow-2xl rounded-3xl py-4 px-6 flex justify-between items-center z-50 pointer-events-auto"
    >
      {/* Navigation items */}
      {items.map((item: NavItem) => {
        const Icon: React.ComponentType<{ className?: string }> = item.icon;
        const active: boolean = isActive(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className="relative flex flex-col items-center text-xs no-underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
          >
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0.98, opacity: 0.8 }}
              animate={active ? { scale: 1.1, opacity: 1 } : { scale: 1, opacity: 0.9 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
            >
              <Button
                variant="ghost"
                className={`p-2 rounded-full transition-all duration-200 ${
                  active
                    ? "text-blue-600 bg-blue-50 shadow-md"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                }`}
                aria-pressed={active}
              >
                <Icon className="w-6 h-6" />
              </Button>
              <span
                className={`mt-1 text-[10px] font-medium transition-colors duration-200 ${
                  active ? "text-blue-600" : "text-gray-600"
                }`}
              >
                {item.label}
              </span>
            </motion.div>

            {/* Active indicator with improved animation */}
            {active && (
              <motion.span
                layoutId="bottom-active-indicator"
                className="absolute -top-3 w-2 h-2 bg-blue-500 rounded-full shadow-sm"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              />
            )}
          </Link>
        );
      })}

      {/* Center FAB with enhanced interactivity */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-7 pointer-events-none">
        <motion.div
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.05 }}
          className="pointer-events-auto"
        >
          <Button
            size="icon"
            aria-label="Create new item"
            className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-xl hover:shadow-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300"
            onClick={() => {
              // Placeholder: Implement modal or navigation logic here
              console.log("FAB clicked - open create modal or navigate");
            }}
          >
            <Plus className="w-8 h-8" />
          </Button>
        </motion.div>
      </div>
    </nav>
  );
}
