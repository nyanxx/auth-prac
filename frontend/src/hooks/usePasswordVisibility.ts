import { useState } from "react";

export function usePasswordVisibility() {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    function togglePasswordVisibility() {
        setIsPasswordVisible(prev => !prev);
    }

    return {
        isPasswordVisible,
        inputType: isPasswordVisible ? "text" : "password",
        togglePasswordVisibility,
    };
}