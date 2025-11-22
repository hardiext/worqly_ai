"use client"
import Image from "next/image";
import Navbar from "../components/organisms/navbar";
import PatternBG from "../components/template/backgroundPatern";
import Hero from "../components/template/hero";
import Patern from "../components/template/patern2";

export default function Home() {
  return (
    <>
      <div className="dark:bg-black relative min-h-screen ">
        
          <Patern />
        
        <Navbar />
        {/* <div>
          <PatternBG />
        </div> */}
        
        <div>
          <Hero />
        </div>

      </div>
    </>
  );
}

