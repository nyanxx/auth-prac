import { NavLink } from "react-router"

const Home = () => {
    return (
        <main className="p-4 flex  justify-center items-center">
            <div className="flex flex-col justify-center items-center bg-gray-300 p-5 rounded-2xl">
                <div className="text-2xl font-bold mb-2">Not logged in</div>
                <NavLink to="/signin" className="mb-2 hover:underline cursor-pointer">Sign In </NavLink>
                <NavLink to="/signup" className="hover:underline cursor-pointer">Sign Up</NavLink>
            </div>
        </main >
    )
}

export default Home

