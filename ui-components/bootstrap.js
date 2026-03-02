import React from 'react';
import { createRoot } from 'react-dom/client';
import Button from './src/Button';

const App = () => {
  return (
    <div>
        <h1>Module Federation</h1>
        <hr />
        Button component: <Button>Click me</Button>
    </div>
  );
};

const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App />);
