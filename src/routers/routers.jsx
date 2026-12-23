import { createBrowserRouter } from "react-router-dom";
import MainLayouts from "../MainLayouts/MainLayouts";
import Home from "../pages/Home/Home";
import ProjectDetails from "../pages/ProjectDetails/ProjectDetails";

export const router = createBrowserRouter([
    {
         path: "/",
      element: <MainLayouts></MainLayouts>,
      children : [
        {
            path: "/",
            element : <Home></Home>
        },
        {
        path: "projects/:id",
        element: <ProjectDetails></ProjectDetails>,
      },
      ]
      
    }
])