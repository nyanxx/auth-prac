import { createContext, useContext, useState, type ReactNode } from "react";
import { BACKEND_URL } from "../config";

export type User = {
    id: string | null
    name: string | null
    accessToken: string | null
}

type AuthContextValue = {
    user: User,
    isAuthenticated: boolean,
    setAuthLogin: (userData: User) => void,
    setAuthLogout: () => void,
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("AuthContext must be used inside provider")
    }
    return context
}

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User>({
        id: null,
        name: null,
        accessToken: null
    })

    const isAuthenticated = !!user.accessToken

    const setAuthLogin = (userData: User) => setUser(userData)

    const logout = async () => {
        try {
            const response = await fetch(`${BACKEND_URL}/logout`, {
                method: "POST",
                credentials: "include"
            })
            const data = await response.json()
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    const setAuthLogout = () => {
        try {
            logout()
        } finally {
            setUser({
                id: null,
                name: null,
                accessToken: null
            })
        }
    }

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            setAuthLogin,
            setAuthLogout,
        }}>
            {children}
        </AuthContext.Provider>
    )
}