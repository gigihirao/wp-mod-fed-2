import React from 'react';

const Button = ({ children }) => {
  return <button style={{ padding: "0.4rem 0.8rem", borderRadius: "2.4rem", backgroundColor: "black", color: "white" }}>
    {children}
  </button>;
};

export default Button;