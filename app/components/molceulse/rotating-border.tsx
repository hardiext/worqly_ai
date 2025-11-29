"use client";

import { BorderBeam } from "@/components/ui/border-beam";
import { motion } from "framer-motion";

export default function MagicBorder() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-fit rounded-full px-6 py-2 bg-black backdrop-blur-sm">
            <BorderBeam
                className="rounded-full"
                colorFrom="red"
                colorTo="purple"
                duration={4}
                size={120}
            />

            <span className="text-neutral-200 relative z-10">
                Smart Ai Interview Agent
            </span>
        </motion.div>
    );
}
