import {
    Navigate,
    useNavigate
} from "react-router"
import { useAuthContext } from "../context/AuthContext"

const Welcome = () => {

    const { userStatus: isLoggedIn, setLogin, user } = useAuthContext()
    const navigate = useNavigate()

    return (

        isLoggedIn ?
            <section className="flex flex-col">
                <h2 className="text-4xl font-semibold mb-3">Welcome! {user.name}</h2>
                <div>
                    <button
                        type="button"
                        onClick={() => {
                            setLogin(false)
                        }}

                        className="mr-2 h-full bg-black text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer"
                    >
                        Sign Out
                    </button>
                    <button
                        onClick={() => {
                            navigate("/")
                        }}
                        className="bg-black h-full text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer"
                    >
                        Home Page
                    </button>
                </div>
            </section>
            :
            <Navigate to="/signin" replace />
    )
}

export default Welcome