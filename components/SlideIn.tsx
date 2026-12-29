"use client";

import * as m from "motion/react-m";

type Props = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

// Le bloc monte un peu quand il arrive à l'écran.
// On n'utilise pas opacity: 0, comme ça le texte reste visible même sans JavaScript.
export default function SlideIn({ children, className = "", hover = false }: Props) {
  return (
    <m.div
      className={`animated ${className}`}
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      whileHover={hover ? { y: -4 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
