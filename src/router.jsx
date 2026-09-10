import { createBrowserRouter, Outlet } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/layout";
import About from "./pages/About";
import Categories from "./pages/Categories";
import Products from "./pages/Products";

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
				path: "/Categories",
				element: <Categories />
			},
			{
				path: "/Products",
				element: <Products />
			},
			{
				path: "*",
				element: <NotFound />
			},
		]
	}
])

export default myRouter