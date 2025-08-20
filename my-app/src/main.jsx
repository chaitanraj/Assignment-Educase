import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Landing from './landing.jsx'
import Login from './login.jsx';
import Signup from './signup.jsx';

const router=createBrowserRouter([
  {
    path:"/",
    element: <Landing />
  },
  {
    path:"/login",
    element: <Login />
  },
  {
    path:"/signup",
    element: <Signup />
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
    <App />
  </StrictMode>,
)
