import { motion } from "framer-motion";

export const LogoCarousel = () => {
  const logos = [
    "/log1.png",
    "/log2.png",
    "/log3.png",
    "/log4.png",
    "/log5.png",
  ];

  // Duplicate logos so the scroll looks infinite
  const extendedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="w-full overflow-hidden cursor-pointer bg-[#050505] backdrop-blur-sm py-12 mt-20">
      <motion.div
        className="flex space-x-16"
        style={{
          width: "fit-content",
          display: "flex",
          gap: "4rem",
        }}
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }} 
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
      {extendedLogos.map((item, index) => (
        <motion.img
          key={index}
          src={item}
          alt="logo"
          className="h-8 object-contain"
          initial={{
            opacity: 0.5,
          }}
          whileHover={{
            opacity: 1,
            scale: 1.05,
            transition: { duration: 0.2 },
          }}
        />
      ))}
      </motion.div>
    </div>
  );
};
