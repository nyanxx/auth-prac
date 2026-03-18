import { NavLink } from "react-router"
import { useAuthContext } from "../context/AuthContext"

const Home = () => {

    const { authStatus, user } = useAuthContext()

    return (
        <main className="p-4 flex  justify-center items-center">
            <div className="flex flex-col justify-center items-center bg-gray-300 p-5 rounded-2xl">
                <div className="text-2xl font-bold mb-2">
                    {(authStatus === "authenticated") ? `Logged in as ${user.name}` : "Not logged in"}
                </div>
                <NavLink to="/login" className="bg-black w-20 text-center text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer grow-0 mb-2">Login</NavLink>
                <NavLink to="/register" className="bg-black w-20 text-center text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer grow-0 mb-2">Register</NavLink>
                {/* {isAuthenticated && < NavLink to="/dashboard" className="bg-black  text-center text-white py-1 px-3 rounded-lg hover:bg-[#161616] cursor-pointer grow-0">Dashboard</NavLink>} */}
                <NavLink to="/dashboard" className="bg-black  text-center text-white py-1 px-3 rounded-lg hover:bg-[#161616] cursor-pointer grow-0">Dashboard</NavLink>
            </div>
        </main>
    )
}

export default Home

