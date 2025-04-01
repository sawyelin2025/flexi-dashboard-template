
import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface MotionDivProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  type?: "fadeIn" | "slideInFromLeft" | "slideInFromRight" | "slideInFromBottom" | "slideInFromTop" | "scale" | "bounce";
  className?: string;
}

export const MotionDiv = ({
  children,
  delay = 0,
  duration = 0.5,
  type = "fadeIn",
  className,
  ...props
}: MotionDivProps & Omit<HTMLMotionProps<"div">, "animate" | "initial" | "transition">) => {
  const animations = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration, delay, ease: "easeInOut" },
    },
    slideInFromLeft: {
      initial: { x: -50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      transition: { duration, delay, ease: "easeOut" },
    },
    slideInFromRight: {
      initial: { x: 50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      transition: { duration, delay, ease: "easeOut" },
    },
    slideInFromBottom: {
      initial: { y: 50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration, delay, ease: "easeOut" },
    },
    slideInFromTop: {
      initial: { y: -50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration, delay, ease: "easeOut" },
    },
    scale: {
      initial: { scale: 0.9, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { duration, delay, ease: "easeOut" },
    },
    bounce: {
      initial: { y: -20, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { 
        duration, 
        delay, 
        type: "spring", 
        stiffness: 300, 
        damping: 10 
      },
    },
  };

  const selectedAnimation = animations[type];

  return (
    <motion.div
      className={className}
      {...props}
      initial={selectedAnimation.initial}
      animate={selectedAnimation.animate}
      transition={selectedAnimation.transition}
    >
      {children}
    </motion.div>
  );
};

interface MotionHoverProps {
  children: React.ReactNode;
  scale?: number;
  className?: string;
}

export const MotionHover = ({
  children,
  scale = 1.05,
  className,
  ...props
}: MotionHoverProps & Omit<HTMLMotionProps<"div">, "whileHover" | "whileTap">) => {
  return (
    <motion.div
      className={className}
      {...props}
      whileHover={{ scale, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  );
};

interface MotionListProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

export const MotionList = ({
  children,
  staggerDelay = 0.1,
  className,
  ...props
}: MotionListProps & Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate">) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      className={className}
      {...props}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={itemVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
};
