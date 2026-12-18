import React from "react";
import { RiCrossLine } from "react-icons/ri"; // Import the cross icon

const ClassicDivider: React.FC = () => {
  return (
    <div className="flex items-center justify-center my-8">
      <div className="w-1/4 h-px bg-gray-300"></div>
      <RiCrossLine className="mx-4 text-gray-400 text-2xl" />{" "}
      {/* Use the React Icons cross */}
      <div className="w-1/4 h-px bg-gray-300"></div>
    </div>
  );
};

export default ClassicDivider;
