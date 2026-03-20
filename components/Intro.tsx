"use client";

import Image from "next/image";
import { useState } from "react";

interface IntroProps {
  name: string;
  title: string;
}

export default function Intro({ name, title }: IntroProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="intro relative flex max-w-2xl flex-col gap-8 sm:flex-row">
      <div className="p-2">
        <div
          className="relative inline-block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Glow Effect */}
          <div
            className={`absolute -inset-2 rounded-full bg-[#763CAC] opacity-75 blur-2xl ${
              isHovered ? "animate-wobble" : ""
            }`}
          />
          <div
            className={`absolute -inset-2 rounded-full bg-[#320F85] opacity-50 blur-3xl ${
              isHovered ? "animate-wobble" : ""
            }`}
          />
          <Image
            src="/avatars/with-laptop.png"
            alt="Manal with laptop"
            width={300}
            height={300}
            className="relative z-10 rounded-lg"
          />
        </div>
      </div>
      <div className="z-10 flex flex-col justify-center gap-2 font-preahvihear text-white">
        <p className="text-sm">
          Hello I am{" "}
          <span className="text-purple">{name}</span>
        </p>
        <p className="text-xl">
          {title}
        </p>
        <p className="text-sm">Curious Child</p>
        <p className="text-xl">
          Astonished by the{" "}
          <span className="bg-[url('/vectors/Ellipse.svg')] bg-contain bg-center bg-no-repeat px-4 text-purple">
            World
          </span>
          ...
        </p>
        <p className="text-sm">Because I have not yet become world-weary</p>
        <p className="text-center text-[10px] font-light italic text-purple">
          inspired by Sophie&apos;s World - Jostein Gaarder
        </p>
      </div>
    </div>
  );
}
