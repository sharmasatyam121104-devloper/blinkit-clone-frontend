import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import SerachPage from "../pages/SerachPage";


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
            }
        ]
    }
])

export default router