import { Link, Navigate, useLocation } from "react-router";
import { useAuthContext, type User } from "../context/AuthContext";
import { LOGIN_ENDPOINT } from "../config";
import { authHero } from "../assets";
import { useEffect, useRef, useState } from "react";
import { ErrorIcon } from "../assets/ErrorIcon";
import axios from "../api/axios";
import { AxiosError } from "axios";

// FIX: the error msg shake only happen one time after it been mounted even if the value change the msg don't shake

const Login = () => {
    const { setUser, authStatus, setAuthStatus } = useAuthContext()
    const [loginFailed, setLoginFailed] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")
    const emailRef = useRef<HTMLInputElement>(null)
    const location = useLocation()
    const from = location.state?.from?.pathname || "/dashboard"
    // navigate(from)

    const formHandler = async (formData: FormData) => {
        const email = formData.get("signin-email")
        const password = formData.get("signin-password")
        const user = { email, password }

        try {
            const response = await axios.post(LOGIN_ENDPOINT, JSON.stringify(user), {
                withCredentials: true,
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (response.status === 200) {
                const userGot: User = {
                    id: null,
                    name: response.data.loginStatus.data.username,
                    accessToken: response.data.loginStatus.data.userAccessToken
                }
                setErrorMsg('')
                setUser(userGot)
                setAuthStatus("authenticated")
            }
        } catch (error) {
            setAuthStatus("unauthenticated")
            if (error instanceof AxiosError) {
                setLoginFailed(true)
                if (!error.response) {
                    console.error("Unable to connect. Please try again later.")
                    setErrorMsg("Unable to connect. Please try again later.")
                } else if (error.response.status === 401) {
                    console.error("Invalid Credentials")
                    setErrorMsg("Invalid Credentials")
                } else if (error.response?.status === 404) {
                    console.error("User Not Found")
                    setErrorMsg("User Not Found")
                } else {
                    console.error("Login failed. Please try again.")
                    setErrorMsg("Login failed. Please try again.")
                }
            } else {
                console.error("Unexpected error occurred.")
                setErrorMsg("Unexpected error occurred.")
            }
            // focus on error so screen reader and read it 

            // SCOPE: add role functionality and know what are role codes are like 2001 and 1984
            // have backend login with username and add roles like editor, admin, 
        }

    };

    useEffect(() => {
        emailRef.current?.focus()
    }, [])

    if (authStatus === "authenticated") {
        return <Navigate to={from} replace />
    }

    return (
        <main className="flex h-screen justify-between">
            <div className="overflow-clip p-4 hidden md:block w-full relative">
                <Link to={".."} relative="path" className="text-[#393939] absolute right-7 top-6 bg-[#8e47cb4c] rounded-2xl text-sm px-1.5 py-px font-medium">Go Home</Link>
                <img src={authHero} alt="" className="h-full w-full rounded-2xl object-cover shadow-sm" />
            </div>
            <section className="py-17 px-15 flex flex-col justify-center gap-4 w-full text-gray-400 max-w-175 ">
                <h1 className="text-white text-4xl font-medium">Login</h1>
                {
                    loginFailed &&
                    <div
                        className="text-red-600 inline-flex items-center gap-2 animate-shake">
                        <ErrorIcon />
                        {/* Invalid Credentials */}
                        {errorMsg}
                    </div>
                }
                <form action={formHandler} className="flex flex-col">
                    <label htmlFor="signin-email" className="font-medium sr-only">
                        Email:
                    </label>
                    <input
                        ref={emailRef}
                        className="border rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300"
                        name="signin-email"
                        id="signin-email"
                        type="email"
                        placeholder="Email"
                        defaultValue={"delulu@example.com"}
                        required
                    />
                    <label htmlFor="signin-password" className="font-medium sr-only">
                        Password:
                    </label>
                    <input
                        className="border rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300"
                        name="signin-password"
                        id="signin-password"
                        type="password"
                        placeholder="Password"
                        defaultValue={"pass@123"}
                        required
                    />
                    <button
                        type="submit"
                        className="bg-[#6d54b5] text-white font-medium py-2 px-2 rounded-md hover:bg-[#5f4a9d] cursor-pointer grow-0"
                    >
                        Login
                    </button>
                </form>
                <div className="flex text-sm text-gray-400 justify-between">
                    <p>
                        Don't have an account?
                        <Link className="hover:underline text-blue-600 ml-1" to={"/register"}>
                            Create account
                        </Link>
                    </p>
                    <p className="cursor-pointer hover:underline">Forget Password</p>
                </div>
            </section>
        </main>
    );
};

export default Login;
