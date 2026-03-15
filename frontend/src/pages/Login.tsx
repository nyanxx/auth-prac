import { Link, Navigate } from "react-router";
import { useAuthContext, type User } from "../context/AuthContext";
import { BACKEND_URL } from "../config";
import { authHero } from "../assets";
import { useState } from "react";
import { ErrorIcon } from "../assets/ErrorIcon";

const Login = () => {
    const { setAuthLogin, isAuthenticated } = useAuthContext()
    const [loginFailed, setLoginFailed] = useState(false)

    const formHandler = async (formData: FormData) => {
        const email = formData.get("signin-email")
        const password = formData.get("signin-password")
        const user = { email, password }

        try {
            const response = await fetch(`${BACKEND_URL}/login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user)
            })
            const result = await response.json()
            if (!response.ok) {
                setLoginFailed(true) 
                return
            }


            if (response.status === 200) {
                const userGot: User = {
                    id: null,
                    name: result.loginStatus.data.username,
                    accessToken: result.loginStatus.data.userAccessToken
                }
                setAuthLogin(userGot)
            }
        } catch (error) {
            console.error(error)
        }

    };

    if (isAuthenticated) {
        return <Navigate to="/dashboard" />
    }

    return (
        <main className="flex h-screen justify-between">
            <div className="overflow-clip p-4 hidden md:block w-full relative">
                <Link to={".."} relative="path" className="text-[#393939] absolute right-7 top-6 bg-[#8e47cb4c] rounded-2xl text-sm px-1.5 py-px font-medium">Go Home</Link>
                <img src={authHero} alt="" className="h-full w-full rounded-2xl object-cover shadow-sm" />
            </div>
            <section className="py-17 px-15 flex flex-col justify-center gap-4 w-full text-gray-400 max-w-175 ">
                <h1 className="text-white text-4xl font-medium">Login</h1>
                {loginFailed && <div className="text-red-600 inline-flex items-center gap-2 animate-shake"><ErrorIcon /> Invalid Credentials</div>}
                <form action={formHandler} className="flex flex-col">
                    <label htmlFor="signin-email" className="font-medium sr-only">
                        Email:
                    </label>
                    <input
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
