import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CursorGlow = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="cursor-glow"
      animate={{ x: cursorPosition.x - 10, y: cursorPosition.y - 10 }}
      transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
    />
  );
};

export default CursorGlow;
