import { Link, Outlet } from "react-router"
// import { useAuthContext } from "../context/AuthContext";

const MainLayout = () => {

    // const { authStatus } = useAuthContext();

    // if (authStatus === "loading") return <div></div>; // hydrate

    // if (authLoading) {
    //     return <div>Initializing session...</div>;
    // }

    return (
        <>
            <header className="bg-blue-600 text-white p-4 shadow-md font-semibold">
                <Link to={"/"}>
                    <h1 className="text-xl">Auth Practice</h1>
                </Link>
            </header>
            <main className="p-4 flex justify-center items-center">
                <Outlet />
            </main >
            <footer className="bg-gray-800 text-white p-4 mt-auto">
                <p>&copy; 2026 Auth Practice</p>
            </footer>
        </>
    )
}

export default MainLayout