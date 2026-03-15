import { Link } from "react-router";
import { BACKEND_URL } from "../config";
import { authHero } from "../assets";

const Register = () => {
    const formHandler = async (formData: FormData) => {
        const userEmail = formData.get("signup-email")
        const userPassword = formData.get("signup-password")
        const newUser = {
            email: userEmail,
            password: userPassword
        }

        try {
            const response = await fetch(`${BACKEND_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newUser)
            })
            // if (!response.ok) throw new Error("Fetch Error: Error while registration")
            const result = await response.json()
            console.log(result)
        } catch (error) {
            console.error(error)
        }
    };
    
    return (
        <main className="flex h-screen justify-between">
            <div className="overflow-clip p-4 hidden md:block w-full relative">
                <Link to={".."} relative="path" className="text-[#393939] absolute right-7 top-6 bg-[#8e47cb4c] rounded-2xl text-sm px-1.5 py-px font-medium">Go Home</Link>
                <img src={authHero} alt="" className="h-full w-full rounded-2xl object-cover shadow-sm" />
            </div>
            <section className="py-17 px-15 flex flex-col justify-center gap-4 w-full text-gray-400 max-w-175 ">
                <h1 className="text-white text-4xl font-medium">Register</h1>
                <form action={formHandler} className="flex flex-col ">
                    <label htmlFor="signup-email" className="font-medium sr-only">
                        Email:
                    </label>
                    <input
                        className="border rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300"
                        id="signup-email"
                        name="signup-email"
                        type="email"
                        placeholder="Email"
                        defaultValue={"delulu@example.com"}
                        required
                    />
                    <label htmlFor="signup-password" className="font-medium sr-only">
                        Password:
                    </label>
                    <input
                        className="border rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300"
                        name="signup-password"
                        id="signup-password"
                        type="password"
                        placeholder="Password"
                        defaultValue={"pass@123"}
                        required
                    />
                    <button
                        type="submit"
                        className="bg-[#6d54b5] text-white font-medium py-2 px-2 rounded-md hover:bg-[#5f4a9d] cursor-pointer grow-0"
                    >
                        Create account
                    </button>
                </form>
                <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link className="hover:underline text-blue-600" to={"/login"}>
                        Login
                    </Link>
                </p>
            </section>
        </main>

    );
};

export default Register;
