import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import MainLayout from "./layout/MainLayout";
import SingIn from "./components/SignIn";
import SingUp from "./components/SignUp";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/signin",
                Component: SingIn
            },
            {
                path: "/signup",
                Component: SingUp
            },
        ]
    },
    {
        path: "*",
        Component: NotFound
    }
])

export { router }