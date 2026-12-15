"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  const reduce = useReducedMotion();

  if (reduce) return null;

  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}
