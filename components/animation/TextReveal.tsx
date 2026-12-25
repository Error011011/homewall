'use client'

import { motion } from "motion/react";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const TextReveal = ({
  children,
  delay = 0.25,
  className,
}: TextRevealProps) => {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
