import { useEffect, useState } from "react";
import AlertIcon from "./AlertIcon";

type AlertProps = {
    type: "error" | "warning" | "fix" | "success";
    message?: string;
};

type AlertTypeTheme = {
    div: string
    leftAccent: string,
    defaultMsg: string
}

const typeStyles: Record<string, AlertTypeTheme> = {
    error: {
        div: "text-red-600 bg-red-600/10 border-red-600",
        leftAccent: "bg-red-600",
        defaultMsg: "Oops! Something went terribly wrong"
    },
    warning: {
        div: "text-yellow-600 bg-yellow-600/10 border-yellow-600",
        leftAccent: "bg-yellow-600",
        defaultMsg: "Warning! Please check your input."

    },
    fix: {
        div: "text-blue-600 bg-blue-600/10 border-blue-600",
        leftAccent: "bg-blue-600",
        defaultMsg: "Action required! Please fix the issue."

    },
    success: {
        div: "text-green-600 bg-green-600/10 border-green-600",
        leftAccent: "bg-green-600",
        defaultMsg: "Success! Your task is fully completed."

    }
}

export default function Alert({
    type,
    message = typeStyles[type].defaultMsg
    // Scope: x and y based on that the fade direction 
}: AlertProps) {
    const [visible, setVisible] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => setVisible(false), 500);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    return (
        <div
            // max-w-80 w-full
            className={`absolute top-4 right-4 flex items-center justify-between x- h-10 shadow transition-all duration-500 ${fadeOut ? "opacity-0 -translate-y-2.5" : "opacity-100 translate-y-0"}  ${typeStyles[type].div}`} //codemark
        >
            {/* Left accent bar */}
            <div className={`h-full w-1.5 ${typeStyles[type].leftAccent}`}></div>
            {/* Icon + message */}
            <div className="flex items-center px-2">
                <AlertIcon type={type} />
                <p className="text-sm ml-2">{message}</p>
            </div>

            {/* Close button */}
            <button
                type="button"
                aria-label="close"
                onClick={() => {
                    setFadeOut(true)
                    // setVisible(false)
                }}
                className="active:scale-90 transition-all mr-3 cursor-pointer"
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M15 5L5 15M5 5L15 15"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
        </div >
    );
}
