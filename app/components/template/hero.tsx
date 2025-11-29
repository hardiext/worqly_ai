import { images } from "@/assets/list-image";
import { motion } from "framer-motion";
import Image from "next/image";
import RotatingBorder from "../molceulse/rotating-border";
import { Meteors } from "@/components/ui/meteors";
import { HyperText } from "@/components/ui/hyper-text";
import MagicBorder from "../molceulse/rotating-border";
import JobCardPreview from "../molceulse/job-card-perview";
import JobCardPerview2 from "../molceulse/job-card-preview2";
import JobSearchDark from "../molceulse/search-preview";

const Hero = () => {
    return (
        <div className="lg:px-12 py-8 px-6  z-30 relative w-full">
            <Meteors />
            <div className="flex items-center justify-center mt-6">
                <MagicBorder />
            </div>
            <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: -20 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center  mt-12">
                <HyperText className="lg:text-5xl text-3xl text-center lg:max-w-3xl max-w-none leading-snug bg-linear-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent font-bold">Unlock Your Next Career Opportunity with AI.</HyperText>
                <p className="text-sm text-center mt-2 text-neutral-500">Get personalized job recommendations and practice interviews with AI to boost your chances of getting hired.</p>

            </motion.div>
            <div>
                <JobSearchDark />
            </div>
            <JobCardPreview />
            <JobCardPerview2 />
            <div className="lg:hidden">
                <JobCardPreview />
                <JobCardPerview2 />
            </div>
            {/* <div className="relative max-h-[200px] overflow-y-hidden flex items-center justify-center">
                <Image src={images.workCulture} alt="work" width={400}  className="" objectPosition="top"/>
            </div> */}
        </div>
    )
}
export default Hero;