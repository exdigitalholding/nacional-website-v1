"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  render: () => ReactNode;
};

export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  return (
    <div>
      <div
        role="tablist"
        className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-px"
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(item.id)}
              className={`relative inline-flex items-center gap-2 px-4 py-3 text-sm font-medium tracking-tight transition-colors ${
                isActive
                  ? "text-[var(--fg)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {item.icon}
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute -bottom-px left-0 right-0 h-[2px] bg-[var(--accent)]"
                  transition={{ duration: 0.4, ease: easeOutExpo }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="relative mt-10">
        <AnimatePresence mode="wait">
          {items.map(
            (item) =>
              item.id === active && (
                <motion.div
                  key={item.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                >
                  {item.render()}
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
