import { Link, Navigate } from "react-router";
import { useAuthContext } from "../context/AuthContext";

const SignIn = () => {

    const { userStatus: isLoggedIn, setLogin } = useAuthContext()


    const formHandler = async (formData: FormData) => {
        const email = formData.get("signin-email")
        const password = formData.get("signin-password")
        // if (email === "foo@bar.com" && password === "pass@123") {
        // }
        const user = { email, password }

        try {
            const response = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user)
            })
            // if (!response.ok) throw new Error("Fetch Error: error while login")
            const result = await response.json()
            console.log(result)
            if (response.status === 200) {
                setLogin(true)
            }
        } catch (error) {
            console.error(error)
        }

    };



    if (isLoggedIn) {
        return <Navigate to="/dashboard" />
    }

    return (
        <section className="bg-gray-200 py-8 px-5 rounded-2xl shadow-sm">
            <form action={formHandler} className="flex flex-col mb-3">
                <label htmlFor="signin-email" className="font-medium">
                    Email:
                </label>
                <input
                    className="border rounded-md mb-2 py-px px-2 bg-gray-50"
                    name="signin-email"
                    id="signin-email"
                    type="email"
                    placeholder="foobar@email.com"
                    defaultValue={"foo@bar.com"}
                    required
                />
                <label htmlFor="signin-password" className="font-medium">
                    Password:
                </label>
                <input
                    className="border rounded-md mb-2 py-px px-2 bg-gray-50"
                    name="signin-password"
                    id="signin-password"
                    type="password"
                    placeholder="Password"
                    defaultValue={"pass@123"}
                    required
                />
                <button
                    type="submit"
                    className="bg-black text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer grow-0"
                >
                    Sign In
                </button>
            </form>
            <p className="text-sm text-gray-700">
                Don't have an account?{" "}
                <Link className="hover:underline text-blue-600" to={"/signup"}>
                    Sign Up
                </Link>
            </p>
        </section>
    );
};

export default SignIn;
