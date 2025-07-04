import React from "react";

const Logo: React.FC<{ width?: number; height?: number }> = ({ width = 60, height = 60 }) => (
  <img
    src="/favicon.ico"
    alt="Pathibhara Home Glow Logo"
    width={width}
    height={height}
    className="h-auto w-auto"
    style={{ display: 'block' }}
  />
);

export default Logo; 