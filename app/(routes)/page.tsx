"use client"
import Image from "next/image";
import Navbar from "../components/organisms/navbar";
import PatternBG from "../components/template/backgroundPatern";
import Hero from "../components/template/hero";
import Patern from "../components/template/patern2";
import VelocityText from "../components/molceulse/velocity-text";

export default function Home() {
  return (
    <>
      <div className="bg-black relative min-h-screen overflow-hidden">
        
          <Patern />
        
        <Navbar />
        {/* <div>
          <PatternBG />
        </div> */}
        
        <div>
          <Hero />
          <VelocityText/>
        </div>

      </div>
    </>
  );
}

