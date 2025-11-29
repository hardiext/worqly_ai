import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const AuthButton = () => {
    const router = useRouter();

    const handleClick = () => {
        router.push('/login')
    }
    return (
        <div className="flex items-center space-x-2">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="text-sm py-2 px-6 active:shadow-lg rounded-full border border-neutral-900 text-neutral-300">Contact</motion.button>
            <motion.button
                onClick={handleClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}

                className="text-sm py-2 px-4 active:shadow-lg rounded-full border border-neutral-900 dark:text-neutral-800 bg-white flex gap-2 items-center">Sign In <ChevronRight size={20} /></motion.button>
        </div>
    )
}
export default AuthButton;