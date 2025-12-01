// src/components/ImageMarquee.jsx
import { motion } from "framer-motion";

export default function ImageMarquee({ images }) {
  // list ko duplicate kar rahe hain taa ki infinite loop smooth ho
  const fullList = [...images, ...images];

  return (
    <div className="w-full overflow-hidden py-10">
      <motion.div
        className="flex gap-6"
        // Pure row ko left ki taraf slide kara rahe hain
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30, // speed yahi se control kar sakte ho
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {fullList.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            className="
              h-64 w-auto object-cover rounded-md
              flex-shrink-0
              shadow-md
              transition-all duration-500
            "
            // base floating / breathing motion (sab images pe)
            animate={{
              y: [0, -8, 0],
              rotate: [-1, 1, -1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            // HOVER: sirf yahi image zoom in hogi
            whileHover={{
              scale: 1.08, // zoom IN
              y: -12,      // thoda aur upar
            }}
            whileTap={{ scale: 1.0 }}
          />
        ))}
      </motion.div>
    </div>
  );
}
