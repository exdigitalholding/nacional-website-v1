"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { easeOutExpo } from "@/lib/motion";

const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Um dígito em "reel" de cassino: gira algumas voltas completas (0→9)
 * e assenta no valor final. Dígitos à direita giram mais tempo, criando
 * o efeito de parada em cascata (esquerda → direita).
 */
function Reel({
  value,
  index,
  play,
}: {
  value: number;
  index: number;
  play: boolean;
}) {
  const spins = 4 + index; // voltas completas antes de assentar
  const cells: number[] = [];
  for (let s = 0; s < spins; s++) cells.push(...STRIP);
  for (let d = 0; d <= value; d++) cells.push(d); // aterrissa no valor
  const offset = cells.length - 1; // em "em" (cada célula = 1em)

  return (
    <span
      className="relative inline-block h-[1em] overflow-hidden align-bottom tabular-nums"
      style={{ width: "0.62em" }}
    >
      <motion.span
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={play ? { y: `-${offset}em` } : { y: 0 }}
        transition={{
          duration: 2.1 + index * 0.35,
          ease: easeOutExpo,
          delay: 0.15,
        }}
      >
        {cells.map((d, i) => (
          <span
            key={i}
            className="flex h-[1em] items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default function RollingNumber({
  value,
  prefix,
  className,
}: {
  value: number;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const digits = String(value).split("").map(Number);

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: "inline-flex", flexWrap: "nowrap" }}
      aria-label={`${prefix ?? ""}${value}`}
    >
      <span aria-hidden style={{ display: "inline-flex", flexWrap: "nowrap" }}>
        {prefix && <span>{prefix}</span>}
        {digits.map((d, i) => (
          <Reel key={i} value={d} index={i} play={inView} />
        ))}
      </span>
    </span>
  );
}
