import { Link } from "react-router";

const SingUp = () => {
    const formHandler = async (formData: FormData) => {
        // console.log(formData);
        // how should i sent the data
        // i will need to send the data at /register router
        // data will be send as what applicaton/ json or what
        // what is the form-data option (you will send the formData directly in the body)

        const userEmail = formData.get("signup-email")
        const userPassword = formData.get("signup-password")
        const newUser = {
            email: userEmail,
            password: userPassword
        }

        const response = await fetch("http://localhost:3000/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newUser)
        })
        if (!response.ok) throw new Error("Fetch Error: error while registration")
        const result = await response.json()
        console.log(result)
    };

    return (
        <section className="bg-gray-200 py-8 px-5 rounded-2xl shadow-sm">
            <form action={formHandler} className="flex flex-col mb-3 ">
                <label htmlFor="signup-email" className="font-medium">
                    Email:
                </label>
                <input

                    className="border rounded-md mb-2 py-px px-2 bg-gray-50"
                    id="signup-email"
                    name="signup-email"
                    type="email"
                    placeholder="foobar@email.com"
                    defaultValue={"foobar@email.com"}
                    required
                />
                <label htmlFor="signup-password" className="font-medium">
                    Password:
                </label>
                <input
                    className="border rounded-md mb-2 py-px px-2 bg-gray-50"
                    name="signup-password"
                    id="signup-password"
                    type="password"
                    placeholder="Password"
                    defaultValue={"root@123"}
                    required
                />
                <button
                    type="submit"
                    className="bg-black text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer grow-0"
                >
                    Sign Up
                </button>
            </form>
            <p className="text-sm text-gray-700">
                Already have an account?{" "}
                <Link className="hover:underline text-blue-600" to={"/signin"}>
                    Sign In
                </Link>
            </p>
        </section>
    );
};

export default SingUp;
