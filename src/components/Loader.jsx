// src/components/Loader.jsx
import { motion } from "framer-motion";

export default function Loader({ onFinish }) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-[#8c8c85] z-50"
      initial={{ opacity: 1 }}
      animate={{
        backgroundColor: ["#8c8c85", "#d6dbd5", "#f7f7f0"],
      }}
      transition={{ duration: 1.6, ease: "easeInOut" }}
      onAnimationComplete={onFinish}
    >
     
    </motion.div>
  );
}
