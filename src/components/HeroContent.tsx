"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { hero } from "@/config/site";

const labelVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.02, ease: "easeOut" } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroContent() {
  const reduceMotion = useReducedMotion();
  const reduced = reduceMotion ?? false;
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { delayChildren: reduced ? 0 : 0.06, staggerChildren: reduced ? 0 : 0.17 },
    },
  };

  return (
    <motion.div
      className="wrap hero-content"
      variants={containerVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
    >
      <motion.p className="hero-eyebrow" variants={labelVariants}>
        INDUSTRIAL AUTOMATION &middot; PRECISION MACHINING &middot; FABRICATION
      </motion.p>
      <motion.h1 id="h-hero" variants={itemVariants}>
        <span className="hero-title-line">Precision machining and </span>
        <span className="hero-title-line">automation, built around </span>
        <span className="hero-title-line">your process.</span>
      </motion.h1>
      <motion.p className="hero-description" variants={itemVariants}>
        {hero.sub}
      </motion.p>
      <motion.div className="row" variants={itemVariants}>
        <a className="btn btn-quote" href="/contact">
          Request a Quote
        </a>
        <a className="btn ghost" href="/expertise">
          Explore solutions
        </a>
      </motion.div>
      <motion.ul className="hero-capabilities" aria-label="Core capabilities" variants={itemVariants}>
        <li>Custom engineering</li>
        <li>Precision components</li>
        <li>Factory automation</li>
      </motion.ul>
    </motion.div>
  );
}
