import { images } from "@/assets/list-image";
import { motion } from "framer-motion";
import Image from "next/image";
import RotatingBorder from "../molceulse/rotating-border";

const Hero = () => {
    return (
        <div className="lg:px-12 py-8 px-6  z-30 relative w-full">
            <div className="mt-4">
               <RotatingBorder/>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: -20 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center  mt-8">
                <h1 className="lg:text-5xl text-3xl text-center lg:max-w-3xl max-w-none leading-snug bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent font-bold">Unlock Your Next Career Opportunity with <span className="bg-gradient-to-r from-red-700 via-fuchsia-700 to-fuchsia-700 bg-clip-text text-transparent">AI</span>.</h1>
                <p className="text-sm text-center mt-2 text-neutral-500">Get personalized job recommendations and practice interviews with AI to boost your chances of getting hired.</p>
            </motion.div>
            {/* <div className="relative max-h-[200px] overflow-y-hidden flex items-center justify-center">
                <Image src={images.workCulture} alt="work" width={400}  className="" objectPosition="top"/>
            </div> */}
        </div>
    )
}
export default Hero;