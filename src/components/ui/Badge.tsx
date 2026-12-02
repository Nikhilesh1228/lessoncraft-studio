import React from "react";

interface BadgeProps {
  tone?: "indigo" | "teal" | "amber" | "emerald" | "rose" | "neutral";
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ tone = "neutral", children }) => {
  return <span className={`badge badge-${tone}`}>{children}</span>;
};
