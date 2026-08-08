import Home from "./Pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from './Pages/Basic';
import Framework from "./Pages/Frameworks";
import Tasks from "./Pages/task/Tasks";
import {useContext } from "react";
import Data from "./context/Data";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import Error404 from "./Pages/Error404";
import EditTask from "Pages/editTask/EditTask";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404/>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tasks",
    element: <Tasks/>,
  },
  {
    path: "/edit-task/:id",
    element: <EditTask/>,
  },
    {
    path: "/signup",
    element: <SignUp/>,
  },
    {
    path: "/signin",
    element: <SignIn/>,
  },
  {
    path: "*",
    element: <Error404/>,
  },
]);
function App() {
    const {theme} = useContext(Data);
console.log(theme)
  return (
<div className={`${theme}`}>
    <RouterProvider router={router} />
</div>
  
  );
}

export default App;