import React from "react";

export default function FadeIn({ children, className = "" }) {
  return (
    <div className={`animate-fade-in ${className}`}>
      {children}
    </div>
  );
}
