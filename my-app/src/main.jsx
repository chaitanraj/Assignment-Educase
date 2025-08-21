import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Landing from './components/landing.jsx'
import Login from './components/login.jsx';
import Signup from './components/signup.jsx';
import Account from './components/account.jsx';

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
  },
  {
    path:"/account",
    element: <Account />
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
    <App />
  </StrictMode>,
)
