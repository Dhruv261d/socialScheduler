import { useState } from "react";
import type { ReactNode } from "react";
import api from "../api/axios";
import { AuthContext } from "./authContextValue";
import type { User } from "./authContextValue";

const getStoredSession = () => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (!storedUser || !storedToken) {
        return { user: null, token: null };
    }

    try {
        const parsedUser = JSON.parse(storedUser) as User;
        api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
        return { user: parsedUser, token: storedToken };
    } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        return { user: null, token: null };
    }
};

export const AuthProvider = ({children}: {children: ReactNode})=>{

    const [session, setSession] = useState(getStoredSession)

    const login = (userData: User, newToken: string)=>{
        setSession({ user: userData, token: newToken })
        localStorage.setItem("user", JSON.stringify(userData))
        localStorage.setItem("token", newToken)
        api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
    }

    const logout = ()=>{
        setSession({ user: null, token: null })
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        delete api.defaults.headers.common["Authorization"];
    }

    return <AuthContext.Provider value={{user: session.user, token: session.token, isLoading: false, login, logout, isAuthenticated: !!session.token}}>
        {children}
    </AuthContext.Provider>

}
