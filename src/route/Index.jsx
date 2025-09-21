import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import SerachPage from "../pages/SerachPage";
import Login from "../pages/Login";
import Register from "../pages/Register";


const router = createBrowserRouter([
    {
        path : "/",
        element :<App/>,
        children:[
            {
                path:"",
                element: <Home/>
            },
            {
                path: "search",
                element: <SerachPage/>
            },
            {
                path: "login",
                element:<Login/>
            },
            {
                path: "register",
                element:<Register/>
            }
        ]
    }
])

export default router