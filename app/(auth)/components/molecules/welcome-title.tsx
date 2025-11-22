// components/molecules/welcome-title.tsx
import { motion } from "framer-motion";

interface WelcomeProp {
  title?: string;
  descripiton: string;
}

const WelcomeTitle = ({ title, descripiton }: WelcomeProp) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute bottom-0 left-0 z-40 p-6 md:p-10 flex flex-col space-y-2 bg-black/40 md:bg-black/20"
    >
      <h1 className="text-white text-xl md:text-3xl font-semibold">
        {title}
      </h1>
      <p className="text-xs md:text-sm text-white">{descripiton}</p>
    </motion.div>
  );
};

export default WelcomeTitle;
