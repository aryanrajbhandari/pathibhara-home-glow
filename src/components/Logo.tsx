import React from "react";

const Logo: React.FC<{ width?: number; height?: number }> = ({ width = 60, height = 60 }) => (
  <img
    src="/logo2.ico"
    alt="Pathibhara Home Glow Logo"
    width={width}
    height={height}
    style={{ display: 'block' }}
  />
);

export default Logo; 