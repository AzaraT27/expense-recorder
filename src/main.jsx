import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App'
import AfterLoginWrapper from './ExpenseRecorderApp/AfterLoginWrapper';
import ManageExpenses from './ExpenseRecorderApp/ManageExpenses';
import ManageCategories from './ExpenseRecorderApp/ManageCategories';
import Profile from './ExpenseRecorderApp/Profile';
import BeforeLoginWrapper from './ExpenseRecorderApp/BeforeLoginWrapper';
import Login from './ExpenseRecorderApp/Login';
import Signup from './ExpenseRecorderApp/Signup';

let myrouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <BeforeLoginWrapper />,
      children: [
        {
          path: "/login",
          element: <Login />
        },
        {
          path: "/signup",
          element: <Signup/>
        }
      ]
    },
    {
      path: "/al",
      element: <AfterLoginWrapper />,
      children: [
        {
          path: "expenses",
          element: <ManageExpenses />
        },
        {
          path: "categories",
          element: <ManageCategories />
        },
        {
          path: "profile",
          element: <Profile />
        }
      ]
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={myrouter} />
  </StrictMode>
)