"use client";
import { images } from "@/assets/list-image";
import Image from "next/image";

export default function PatternBG() {
  return (
    <div className="pointer-events-none select-none z-0">
      <Image
        src={images.backgroundPatern} // otomatis terisi dari upload
        alt="pattern"
        fill
        className="object-cover opacity-10 absolute inset-0"
        priority
      />
    </div>
  );
}
