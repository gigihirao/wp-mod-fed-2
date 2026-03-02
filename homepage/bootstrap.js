import React from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import Homepage from './src/Homepage';

const App = () => {
    const router = createHashRouter([
        {
          path: "/",
          element: <Homepage />,
        },
      ]);
    return (
        <RouterProvider router={router} />
    );
};

const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App />);
