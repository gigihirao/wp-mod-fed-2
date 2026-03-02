import React from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import Signup from './src/Signup';

const App = () => {
    const router = createHashRouter([
        {
          path: "/",
          element: <Signup />,
        },
      ]);
    return (
        <RouterProvider router={router} />
    );
};

const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App />);
