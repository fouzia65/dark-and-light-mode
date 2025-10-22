import React from 'react';
import {
  createBrowserRouter

} from "react-router";
import MainLayout from '../Layout/MainLayout';
import Home from '../Home/Home';
import SignUp from '../signUp/SignUp';

const router = createBrowserRouter([
  {
    path: "/",
  Component: MainLayout,
  children: [
    {
        index: true,
        Component: Home
    },
    {
        path: 'signUp',
        Component: SignUp
    }
  ]
  },
]);

export default router;