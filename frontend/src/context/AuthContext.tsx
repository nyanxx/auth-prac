import { createContext, useContext, useState, type ReactNode } from "react";

type User = {
    name: string,
    id: number,
    loggedIn: boolean
}

type AuthContextValue = {
    userStatus: boolean,
    user: User,
    setLogin: (status: boolean) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("Context Error: see provider or it's values")
    }
    return context
}


export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User>({
        name: "joo",
        id: 123,
        loggedIn: false
    })

    const userStatus = user.loggedIn

    const setLogin = (status: boolean) => {
        setUser(prev => ({ ...prev, loggedIn: status }))
    }

    return (
        <AuthContext.Provider value={{ userStatus, user, setLogin }}>
            {children}
        </AuthContext.Provider>
    )
}