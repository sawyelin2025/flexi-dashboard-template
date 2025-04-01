
import { motion } from "framer-motion";
import React from "react";

interface MotionDivProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  type?: "fadeIn" | "slideInFromLeft" | "slideInFromRight" | "slideInFromBottom" | "slideInFromTop" | "scale" | "bounce";
}

export const MotionDiv = ({
  children,
  delay = 0,
  duration = 0.5,
  type = "fadeIn",
  ...props
}: MotionDivProps) => {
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
      {...props}
      initial={selectedAnimation.initial}
      animate={selectedAnimation.animate}
      transition={selectedAnimation.transition}
    >
      {children}
    </motion.div>
  );
};

export const MotionHover = ({
  children,
  ...props
}: {
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      {...props}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  );
};

export const MotionList = ({
  children,
  staggerDelay = 0.1,
  ...props
}: {
  children: React.ReactNode;
  staggerDelay?: number;
}) => {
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
