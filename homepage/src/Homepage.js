import React from 'react';
import Button from 'uicomponents/Button';
import { Link } from 'react-router-dom';

const Homepage = ({ children }) => {
  const handleOnClick = () => {
    console.log("module button");
    alert('Button component from federated ui components library');
  };

  return (
    <>
      <h1>Homepage</h1>
      <p>
        Module Federation is a new feature in Webpack 5 that allows you to
        dynamically load code from other webpack bundles at runtime.
      </p>
      <Button onClick={handleOnClick}>Click me</Button>
      <br />
      <Link to="/signup">Signup</Link>
    </>
  );
};

export default Homepage;