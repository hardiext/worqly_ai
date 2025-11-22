import AuthButton from "../molceulse/authentication-button"
import NavItem from "../molceulse/nav-item"
import { motion } from "framer-motion"

const Navbar = () => {
    return (
        <header className="max-w-[100vw] py-6 lg:px-8 px-6 overflow-x-hidden relative z-40 bg-transparent ">
            <nav className="w-full flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center space-x-14">
                    <h1 className="text-xl font-semibold text-neutral-300 uppercase">Worq.ly</h1>
                    <NavItem />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <AuthButton />
                </motion.div>

            </nav>
        </header>
    )
}
export default Navbar