"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

type Props = HTMLMotionProps<"div"> & {
  children: ReactNode;
  glow?: boolean;
  className?: string;
};

export default function GlassCard({
  children,
  glow = false,
  className = "",
  ...rest
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`relative group overflow-hidden rounded-2xl glass p-8 transition-colors duration-300 ${className}`}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(120deg, rgba(244,196,48,0.18), rgba(0,168,89,0.12) 60%, rgba(0,0,0,0) 80%)",
          mixBlendMode: "screen",
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          padding: 1,
          background:
            "linear-gradient(120deg, rgba(244,196,48,0.6), rgba(0,168,89,0.6))",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      {glow && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-3/4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(circle, rgba(244,196,48,0.25), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      )}
      <div className="relative z-[1]">{children}</div>
    </motion.div>
  );
}
