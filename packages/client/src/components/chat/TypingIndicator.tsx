import React from "react";

const TypingIndicator = () => {
  return (
    <div className="flex self-start gap-1 px-3 py-3 bg-gray-200 rounded-xl">
      <Dot />
      <Dot delay="delay-100" />
      <Dot delay="delay-200" />
    </div>
  );
};

type DotProps = {
  delay?: string;
};

const Dot = ({ delay }: DotProps) => (
  <div
    className={`w-2 h-2 bg-gray-800 rounded-full animate-pulse ${delay}`}
  ></div>
);

export default TypingIndicator;
