import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MagicCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e) => {
      // Scale cursor when hovering buttons, anchors or interactive modules
      if (
        e.target.tagName === 'BUTTON' || 
        e.target.tagName === 'A' || 
        e.target.closest('button') || 
        e.target.closest('a') || 
        e.target.closest('[role="button"]') ||
        e.target.closest('input') ||
        e.target.closest('textarea')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      height: 32,
      width: 32,
      backgroundColor: "rgba(0, 240, 255, 0.05)",
      border: "1.5px solid #00f0ff",
      boxShadow: "0 0 10px rgba(0, 240, 255, 0.3)"
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      backgroundColor: "rgba(255, 0, 127, 0.15)",
      border: "2px dashed #ff007f",
      boxShadow: "0 0 20px rgba(255, 0, 127, 0.6)"
    }
  };

  const dotVariants = {
    default: {
      x: mousePosition.x - 3,
      y: mousePosition.y - 3,
      backgroundColor: "#ff007f",
      boxShadow: "0 0 8px #ff007f"
    },
    hover: {
      x: mousePosition.x - 3,
      y: mousePosition.y - 3,
      scale: 1.5,
      backgroundColor: "#00f0ff",
      boxShadow: "0 0 12px #00f0ff"
    }
  };

  return (
    <>
      {/* Outer Springing Target Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[99999] hidden md:block"
        variants={variants}
        animate={isHovering ? "hover" : "default"}
        transition={{ type: "spring", stiffness: 450, damping: 25, mass: 0.4 }}
      />
      {/* Center Snapping Core Dot */}
      <motion.div 
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[99999] hidden md:block"
        variants={dotVariants}
        animate={isHovering ? "hover" : "default"}
        transition={{ type: "spring", stiffness: 1000, damping: 50, mass: 0.1 }}
      />
    </>
  );
};

export default MagicCursor;
