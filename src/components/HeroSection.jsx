// src/components/HeroSection.jsx
import { motion } from "framer-motion";
import ImageMarquee from "./ImageMarquee";

const heroTextVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const marqueeVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay: 0.6, // hero text ke baad start
    },
  },
};

export default function HeroSection({ images }) {
  return (
    <div className="min-h-screen flex flex-col justify-between ">
      {/* Hero text wrapper */}
      <section className="pt-24 pb-10 flex flex-col items-center text-center">
        <motion.h2
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-[clamp(2.4rem,4vw,3.4rem)] leading-tight font-normal text-[#1e1e1c]"
        >
          Doing{" "}
          <span className="italic inline-block -skew-x-[14deg]">
            right
          </span>{" "}
          by those who trust us isn’t a strategy — it’s the{" "}
          <span className="italic inline-block -skew-x-[14deg]">
            only
          </span>{" "}
          way we know how to work.
        </motion.h2>
      </section>

      {/* Gallery marquee */}
      <motion.section
        variants={marqueeVariant}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        <ImageMarquee images={images} />
      </motion.section>
    </div>
  );
}
