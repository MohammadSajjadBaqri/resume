import { motion, AnimatePresence } from "framer-motion";

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader = ({ onComplete }: IntroLoaderProps) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-background flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        onAnimationComplete={onComplete}
      >
        {/* Set the scene */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at center, hsl(180 100% 50% / 0.1), transparent 50%)",
          }}
          animate={{
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Animate the mark */}
        <div className="relative">
          {/* Outer glow ring */}
          <motion.div
            className="absolute inset-0 border-2 border-primary/50 rounded-full"
            style={{ width: 150, height: 150, margin: "auto", left: 0, right: 0, top: 0, bottom: 0 }}
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: [0, 1.2, 1], rotate: 360 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Split the inner ring */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <motion.span
              className="font-display text-5xl font-bold text-primary"
              initial={{ x: 0 }}
              animate={{ x: [-20, 0] }}
              transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
            >
              M
            </motion.span>
            <motion.span
              className="font-display text-5xl font-bold gradient-text"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
            >
              S
            </motion.span>
            <motion.span
              className="font-display text-5xl font-bold text-secondary"
              initial={{ x: 0 }}
              animate={{ x: [20, 0] }}
              transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
            >
              B
            </motion.span>
          </motion.div>

          {/* Add a little glow */}
          <motion.div
            className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.5, 0], scale: [0.5, 1.5, 2] }}
            transition={{ delay: 1.5, duration: 1 }}
          />
        </div>

        {/* Progress bar */}
        <motion.div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-1 bg-muted rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-secondary to-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.5, duration: 2, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Loader message */}
        <motion.p
          className="absolute bottom-12 font-display text-xs tracking-widest text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          INITIALIZING EXPERIENCE
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};
