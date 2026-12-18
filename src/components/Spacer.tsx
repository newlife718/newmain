import React from "react";

interface SpacerProps {
  direction?: "horizontal" | "vertical";
  size?: "small" | "medium" | "large";
}

const Spacer: React.FC<SpacerProps> = ({
  direction = "vertical",
  size = "medium",
}) => {
  const spacingClass = {
    small: direction === "vertical" ? "my-2" : "mx-2",
    medium: direction === "vertical" ? "my-4" : "mx-4",
    large: direction === "vertical" ? "my-8" : "mx-8",
  }[size];

  return <div className={spacingClass} />;
};

export default Spacer;
