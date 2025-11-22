// app/page.tsx
'use client'
import { images } from "@/assets/list-image";
import Image from "next/image";
import AuthCard from "../components/molecules/auth-card";
import WelcomeTitle from "../components/molecules/welcome-title";
import ThemeToggle from "@/app/components/molceulse/toggle-switch";

export default function Home() {
  return (
    <main className="min-h-screen dark:bg-neutral-950">
      <section className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Image */}
        <div className="relative overflow-hidden h-64 md:h-auto">
          <Image
            src={images.login_image}
            alt="login-image"
            fill
            className="object-cover z-0"
          />
          <WelcomeTitle
            title="Welcome to Workly, your smart career ✨"
            descripiton="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>

        {/* Right Auth Card */}
        <div className="dark:bg-neutral-950 relative bg-white flex lg:items-center lg:justify-center px-4 py-10">
        
          <AuthCard />
        </div>
      </section>
    </main>
  );
}
