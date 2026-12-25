"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProfileAvatarProps {
  size?: "sm" | "md" | "lg" | "xl" | "portrait";
  className?: string;
}

const sizeMap = {
  sm: "h-9 w-9 rounded-full text-xs",
  md: "h-12 w-12 rounded-full text-sm",
  lg: "h-24 w-24 rounded-full text-xl",
  xl: "h-48 w-48 sm:h-56 sm:w-56 rounded-full text-4xl",
  portrait: "h-[340px] w-full sm:h-[400px] rounded-2xl text-3xl",
};

export function ProfileAvatar({ size = "md", className }: ProfileAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-white/20 bg-[#090C12] shadow-2xl",
        sizeMap[size],
        className
      )}
    >
      {!imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/api/profile-photo"
          alt="Nischay Mehta"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-[50%_18%]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-400 via-cyan-300 to-sky-500 font-display font-bold tracking-tight text-[#030406]">
          <span>NM</span>
        </div>
      )}
    </div>
  );
}
