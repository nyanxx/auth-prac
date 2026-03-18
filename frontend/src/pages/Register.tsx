import { EyeNoneIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import axios from "../api/axios";
import { authHero } from "../assets";
import { ErrorIcon } from "../assets/ErrorIcon";
import { REGISER_ENDPOINT } from "../config";
import { useInputMeta } from "../hooks/useInputMeta";
import { usePasswordVisibility } from "../hooks/usePasswordVisibility";
import { AxiosError } from "axios";
import Alert from "../components/Alert";

const Register = () => {
    const emailRef = useRef<HTMLLabelElement | null>(null);
    const errRef = useRef<HTMLElement | null>(null)

    const email = useInputMeta("email")
    const pwd = useInputMeta("password")
    const confPwd = useInputMeta("password")

    const pwdMatch = (pwd.value === confPwd.value)

    const [errorMsg, setErrorMsg] = useState("") // can be shown in toast
    const [success, setSuccess] = useState(false)

    const passwordField = usePasswordVisibility();
    const confirmPasswordField = usePasswordVisibility();

    const formHandler = async () => {
        // const userEmail = formData.get("signup-email")
        // const userPassword = formData.get("signup-password")
        if (!email.isValid || !pwd.isValid || !pwdMatch) return setErrorMsg("FieldError: Cannot submit!")
        const newUser = {
            email: email.value,
            password: pwd.value
        }

        try {
            const response = await axios.post(
                REGISER_ENDPOINT,
                JSON.stringify(newUser),
                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true
                }
            )

            console.log(response)
            console.log(response.data)
            console.log(JSON.stringify(response, null, 2))
            email.setValue("")
            pwd.setValue("")
            confPwd.setValue("")
            setSuccess(true)
        } catch (error) {
            
            if (error instanceof AxiosError) {
                if (!error.response) {
                    setErrorMsg("Unable to connect. Please try again later.")
                    // instead of logging can be set to errormsg
                } else if (error.response?.status === 409) {
                    setErrorMsg("This username is already taken.")
                } else {
                    setErrorMsg("Registration failed. Please try again.")
                }
            } else {
                setErrorMsg("Unexpected error occurred.")
            }
            // maybe reset the isvalid of the inputs
            email.setValue("")
            pwd.setValue("")
            confPwd.setValue("")
            errRef.current?.focus()
        }
        // todo: if register successfully redirect to login
    };

    useEffect(() => {
        emailRef.current?.focus()
    }, [])

    useEffect(() => {
        function setErrorMsgWrap() {
            setErrorMsg("")
        }
        setErrorMsgWrap()
    }, [email.value, pwd.value, confPwd.value])


    const validEmailStyle = clsx(
        "border focus:outline-none",
        [email.isValid && (email.value.length > 0) && "border border-green-400 focus:outline-none"],
        [!email.isValid && (email.value.length > 0) && "border border-red-400 focus:outline-none"],
    )

    const validPwdStyle = clsx(
        "border focus:outline-none",
        [pwd.isValid && (pwd.value.length > 0) && "border border-green-400 focus:outline-none"],
        [!pwd.isValid && (pwd.value.length > 0) && "border border-red-400 focus:outline-none"],
    )

    const validConfPwdStyle = clsx(
        "border focus:outline-none",
        [pwdMatch && confPwd.isValid && (confPwd.value.length > 0) && "border border-green-400 focus:outline-none"],
        [!pwdMatch && (confPwd.value.length > 0) && "border border-red-400 focus:outline-none"],
        [pwdMatch && !confPwd.isValid && (confPwd.value.length > 0) && "border border-red-400 focus:outline-none"],
    )

    return (
        // if success state true then show login popup or redirect the login page 
        <main className="flex h-screen justify-between">
            {success && <h1>success</h1>}
            {errorMsg && <Alert type="error" message={errorMsg} />}
            <div className="overflow-clip p-4 hidden md:block w-full relative">
                <Link to={".."} relative="path" className="text-[#393939] absolute right-7 top-6 bg-[#8e47cb4c] rounded-2xl text-sm px-1.5 py-px font-medium">Go Home</Link>
                <img src={authHero} alt="" className="h-full w-full rounded-2xl object-cover shadow-sm" />
            </div>
            <section className="py-17 px-15 flex flex-col justify-center gap-4 w-full text-gray-400 max-w-175 ">
                <h1 className="text-white text-4xl font-medium">Register</h1>
                <div className={`${errorMsg ? "inline-flex items-center gap-2 text-red-600 animate-shake" : "sr-only"}`} aria-live="assertive"><ErrorIcon />{errorMsg} </div>
                <form action={formHandler} className="flex flex-col ">
                    <label ref={emailRef} htmlFor="signup-email" className="font-medium sr-only">
                        Email:
                    </label>
                    <input
                        type="email"
                        id="signup-email"
                        name="signup-email"
                        placeholder="Email"
                        className={`rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300 ${validEmailStyle}`}
                        // defaultValue={"delulu@example.com"}
                        autoComplete="off" // don't suggest previous values
                        onChange={(e) => email.setValue(e.target.value)}
                        onFocus={() => email.setFocus(true)}
                        onBlur={() => email.setFocus(false)}
                        // value={email.value} // do i need this
                        aria-invalid={email.isValid ? "false" : "true"}
                        aria-describedby="uidnote"
                        required
                    />
                    <div id="uidnote"
                        className={email.isFocused && email.value && !email.isValid ? "text-xs text-red-500 mb-3 p-3 border rounded-2xl w-80 text-left bg-[#3c364c]" : "sr-only"}
                    >
                        <ul className="flex flex-col gap-0">
                            <li className="inline-flex items-center">
                                <ErrorIcon className="w-2.5 mr-1 stroke-red-500" />
                                Must be a valid email.
                            </li>

                        </ul>
                    </div>
                    <div className="relative">
                        <label htmlFor="signup-password" className="font-medium sr-only">
                            Password:
                        </label>
                        <input
                            className={`w-full rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300 ${validPwdStyle}`}
                            name="signup-password"
                            id="signup-password"
                            type={passwordField.inputType}
                            placeholder="Password"
                            // defaultValue={"pass@123"}
                            onChange={(e) => pwd.setValue(e.target.value)}
                            onFocus={() => pwd.setFocus(true)}
                            onBlur={() => pwd.setFocus(false)}
                            aria-invalid={pwd.isValid ? "false" : "true"}
                            aria-describedby="pwdnote"
                            required
                        />

                        <button
                            className="absolute cursor-pointer flex justify-center items-center right-3 top-1/2 -translate-y-3"
                            type="button"
                            onClick={passwordField.togglePasswordVisibility}>
                            {!passwordField.isPasswordVisible ? <EyeOpenIcon className="scale-125" /> : <EyeNoneIcon className="scale-125" />}
                        </button>
                    </div>
                    <div id="pwdnote"
                        className={pwd.isFocused && pwd.value && !pwd.isValid ? "text-xs text-red-500 mb-3 p-3 border rounded-2xl w-80 text-left bg-[#3c364c]" : "sr-only"}
                    >
                        <ul className="flex flex-col gap-0">
                            <li className="inline-flex items-center">
                                <ErrorIcon className="w-2.5 mr-1 stroke-red-500" />
                                8 to 24 characters.
                            </li>
                            <li>Must include uppercase and lowercase letters, a number and a special character.</li>
                            <li>
                                Allowed special characters:
                                <span aria-label="exclamation mark">!</span>
                                <span aria-label="at symbol">@</span>
                                <span aria-label="hashtag">#</span>
                                <span aria-label="dollar sign">$</span>
                                <span aria-label="percent">%</span>
                            </li>
                        </ul>
                    </div>
                    <div className="relative">
                        <label htmlFor="signup-password" className="font-medium sr-only">
                            Confirm Password:
                        </label>
                        <input
                            className={`w-full rounded-md mb-3 py-2 px-2 bg-[#3c364c] focus:text-gray-300 ${validConfPwdStyle}`}
                            name="signup-confirm-password"
                            id="signup-confirm-password"
                            type={confirmPasswordField.inputType}
                            placeholder="Confirm Password"
                            // defaultValue={"pass@123"}
                            onChange={(e) => confPwd.setValue(e.target.value)}
                            onFocus={() => confPwd.setFocus(true)}
                            onBlur={() => confPwd.setFocus(false)}
                            aria-invalid={confPwd.isValid ? "false" : "true"}
                            aria-describedby="confpwdnote"
                            required
                        />
                        <button
                            className="absolute cursor-pointer flex justify-center items-center right-3 top-1/2 -translate-y-3"
                            type="button"
                            onClick={confirmPasswordField.togglePasswordVisibility}>
                            {!confirmPasswordField.isPasswordVisible ? <EyeOpenIcon className="scale-125" /> : <EyeNoneIcon className="scale-125" />}
                        </button>
                    </div>
                    <div id="confpwdnote"
                        className={confPwd.isFocused && confPwd.value && !pwdMatch ? "text-xs text-red-500 mb-3 p-3 border rounded-2xl w-80 text-left bg-[#3c364c]" : "sr-only"}
                    >
                        <ul className="flex flex-col gap-0">
                            <li className="inline-flex items-center">
                                <ErrorIcon className="w-2.5 mr-1 stroke-red-500" />
                                Must match the first password input field.
                            </li>
                        </ul>
                    </div>
                    <button
                        type="submit"
                        // codemark: when should it be disabled 
                        disabled={email.isValid && pwd.isValid && pwdMatch ? false : true}
                        className={`bg-[#6d54b5] text-white font-medium py-2 px-2 rounded-md  grow-0 ${email.isValid && pwd.isValid && pwdMatch ? "cursor-pointer hover:bg-[#5f4a9d]" : "cursor-not-allowed opacity-70"}`}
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
