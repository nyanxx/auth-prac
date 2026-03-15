import {
    Navigate,
    useNavigate
} from "react-router"
import { useAuthContext } from "../context/AuthContext"
import { BACKEND_URL } from "../config"
import { useEffect, useState } from "react"

const Dashboard = () => {

    const { isAuthenticated, setAuthLogout, setAuthLogin, user } = useAuthContext()
    const navigate = useNavigate()
    const [myData, setMyData] = useState<string[]>([])

    useEffect(() => {


        const refresh = async () => {
    try {
        const response = await fetch(`${BACKEND_URL}/refresh`, {
            method: "POST",
            credentials: "include",
        })

        const data = await response.json()

        if (response.status === 401) {
            console.log(data)
            setAuthLogout()
            navigate("/login")
            return
        }

        if (response.status === 200) {
            // console.log("df", data)
            setAuthLogin({ id: null, name: null, accessToken: data.accessToken })
            return
        }
    } catch (error) {
        console.error(error)
    }
}

        const getMyData = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/me`, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${user.accessToken}`,
                        "Content-Type": "application/json"
                    }
                })
                const data = await response.json()
                if (response.status === 401 || response.status === 500) {
                    console.log("trying to refresh")
                    refresh()
                    return
                }

                const my_Data: string[] = data.routeStatus.data.data
                console.log(data)
                if (my_Data) {
                    setMyData(my_Data)
                }
            } catch (error) {
                console.error(error)
            }
        }

        getMyData()
    }, [user.accessToken, navigate, user.id, user.name, setAuthLogin, setAuthLogout])

    return (
        isAuthenticated ?
            <section className="flex flex-col">
                <h2 className="text-4xl font-semibold mb-3">Welcome! {user.name}</h2>
                <section className="p-4 bg-violet-400 rounded-2xl h-44 mb-3">
                    {myData}
                </section>
                <div>
                    <button
                        type="button"
                        onClick={() => {
                            setAuthLogout()
                        }}

                        className="mr-2 h-full bg-black text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer"
                    >
                        Logout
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
            <Navigate to="/login" replace />
    )
}

export default Dashboard