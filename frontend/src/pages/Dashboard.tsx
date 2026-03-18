import {
    useNavigate
} from "react-router"
import { useAuthContext, useAuthFetch } from "../context/AuthContext"
import {
    useEffect,
    useState
} from "react"

const Dashboard = () => {

    const {
        logout: setAuthLogout,
        user
    } = useAuthContext()

    const navigate = useNavigate()
    const [myData, setMyData] = useState<string[]>([])

    const fetchWithAuth = useAuthFetch()

    useEffect(() => {
        async function getData() {
            try {
                const response = await fetchWithAuth("me", { method: "GET" })
                const data = await response?.json()
                console.log(data)
                setMyData(data.routeStatus.data.data)
            } catch {
                navigate("/login")
            }
        }
        getData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <section className="flex flex-col">
            <h2 className="text-4xl font-semibold mb-3">Welcome! {user.name}</h2>
            <section className="p-4 bg-violet-400 rounded-2xl h-44 mb-3">
                {myData.map(l => <p key={l}>○ {l}</p>)}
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
    )
}

export default Dashboard