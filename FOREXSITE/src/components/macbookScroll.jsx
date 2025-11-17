import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const MacbookScroll = ({ src, alt }) => {
  const containerRef = useRef(null);

  // Track scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Reversed process: start bowed down (45deg), then flatten out
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], ["45deg", "0deg", "0deg"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1]); // start slightly enlarged, then normalize

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-5xl mt-20"
      style={{ perspective: "1200px" }} // enables 3D depth
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-auto rounded-xl shadow-2xl"
        style={{
          rotateX,
          scale,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      />
    </div>
  );
};
