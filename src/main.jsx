import React, { Suspense, lazy } from "react";
import { StrictMode } from 'react'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store  from '../Storage/Storagedata.js'
import ReactDOM from 'react-dom/client'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'

const Home = lazy(() => import("../Pages/Home.jsx"));

const AuthLayout = lazy(() => import("../Component/Protector/AuthLayout.jsx"));

const Login = lazy(() => import("../Component/Login.jsx"));
const Signup = lazy(() => import("../Component/Signup.jsx"));
const ChangedPassword = lazy(() => import("../Pages/ChangedPassword.jsx"));
const AllProduct = lazy(() => import("../Pages/Alltask.jsx"));

const UpdateTask = lazy(() => import("../Pages/Updatetask.jsx"));
const SearchBAr = lazy(() => import("../Pages/Searchtask.jsx"));
const Logout = lazy(() => import("../Component/Logout.jsx"));
const NotFound = lazy(() => import("../Pages/NotFound.jsx"));
const CreateTask = lazy(() => import("../Pages/Createtask.jsx"));





const router=createBrowserRouter([
  { path:"/",
    element:<App/>,
    children:[
      { index: true, element: <Home /> },
      {
        path:"/Home",
        element:<Home/>,
      },
      {
        path:"/login",
        element:(
          <AuthLayout >
            <Login/>
            </AuthLayout>
        ),
      },
      
      {
        path:"/signup",
        element:(
          <AuthLayout authentication={false}>
            <Signup/>
          </AuthLayout>
        ),
      },
      {
        path:"/changed-password",
        element:(
          <AuthLayout authentication  >
                {" "}
           <ChangedPassword/>
          </AuthLayout>
        ),
      },
     
      
      {
        path:'/products',
        element:( 
           <AuthLayout authentication  >
                {" "}
            
            <AllProduct/>
          </AuthLayout>
        ),
      },
      {
        path:'/update-product/:productId',
        element:(
          
            <UpdateTask/>
          
        ),
      },
      
      {
        path:'/search',
        element:(
          <AuthLayout authentication ={false}>
            
            <SearchBAr/>
          </AuthLayout>
        ),
      },
        {
        path:'/logout',
        element:(
          <AuthLayout authentication ={false}>
            
            <Logout/>
          </AuthLayout>
        ),
      },
      {
        path:'/create-task',
        element:(
          <AuthLayout authentication >
            {" "}
            <CreateTask/>
          </AuthLayout>
        ),
      },
      {
        path:"/*",
        element: <NotFound/>
      }

    ],
     }
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      
    <RouterProvider router={router}/>
    </Provider>
    
  </StrictMode>,
)
