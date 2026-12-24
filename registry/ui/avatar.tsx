"use client";

import { useState } from "react";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-lg" };

export function Avatar({ name, src, size = "md", className = "" }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase() || "?";

  return (
    <span className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 font-semibold text-slate-700 ring-1 ring-slate-200 ${sizes[size]} ${className}`}>
      {src && !failed ? <img src={src} alt={name} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" /> : null}
      <span aria-hidden={Boolean(src && !failed)}>{initials}</span>
      {!src || failed ? <span className="sr-only">{name}</span> : null}
    </span>
  );
}

export default Avatar;
