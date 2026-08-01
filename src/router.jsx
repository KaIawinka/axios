import { createBrowserRouter, Outlet } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/layout";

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
				path: "*",
				element: <NotFound />
			},
		]
	}
])

export default myRouter