import { createBrowserRouter, Outlet } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/layout";
import About from "./pages/About";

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
				path: "/About",
				element: <About />
			},
			{
				path: "*",
				element: <NotFound />
			},
		]
	}
])

export default myRouter