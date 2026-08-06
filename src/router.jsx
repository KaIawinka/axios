import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Servise from "./pages/Servise";
import Jiko from "./pages/Jiko";
import Kin from "./pages/kin";
import Register from "./pages/Register";
import Login from "./pages/Login";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "servise",
                element: <Servise />
            },
            {
                path: "jiko",
                element: <Jiko />
            },
            {
                path: "kin",
                element: <Kin />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "login",
                element: <Login />
            }
        ]
    }
])

export default myRouter