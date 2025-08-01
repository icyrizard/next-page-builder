"use client";

import React, { useEffect, useState } from "react";

const WindowSizeDisplay = () => {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    if (!window) {
      return;
    }

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 bg-gray-800 bg-opacity-75 text-white p-3 rounded shadow-md z-50">
      <div>
        {dimensions.width}px x {dimensions.height}px
      </div>
    </div>
  );
};

export default WindowSizeDisplay;
