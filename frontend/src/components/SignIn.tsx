import { Link } from "react-router"

const SignIn = () => {

    const formHandler = (formData: FormData) => {
        console.log(formData)
    }

    return (
        <section >
            <form action={formHandler} className="flex flex-col mb-3">
                <label htmlFor="signin-email" className="font-medium">Email:</label>
                <input className="border rounded-md mb-2 py-px px-2" id="signin-email" type="email" placeholder="foobar@email.com" required />
                <label htmlFor="signin-password" className="font-medium">Password:</label>
                <input className="border rounded-md mb-2 py-px px-2" id="signin-password" type="password" placeholder="Password" required />
                <button type="submit" className="bg-black text-white py-1 px-2 rounded-lg hover:bg-[#161616] cursor-pointer grow-0">Sign In</button>
            </form>
            <p className="text-sm text-gray-700">Already have an account? <Link className="hover:underline text-blue-600" to={"/signup"}>Sign Up</Link></p>
        </section>

    )
}

export default SignIn