
import { createContext, useContext, useEffect, useState } from "react";
import api from "../API/api";

const appcontext = createContext(undefined);

export function appcontextProvider({ children }) {

    // Auth States
    const [user, setuser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);

    // Auth Actions
    const checkSession = async () => {
        try {
            const { data } = await api.get("/api/auth/me");
           // setuser(data.user);
        } catch (error) {
            setuser(null);
        } finally {
            setLoadingUser(false);
        }
    };

    useEffect(() => {
        checkSession();
    }, [checkSession]);

    return (
        <appcontext.Provider
            value={{
                user,
                loadingUser
            }}
        >
            {children}
        </appcontext.Provider>
    );
}

export function useappcontext() {
    const context = useContext(appcontext);

    if (context == undefined) {
        throw new Error("useappcontext must be used within an appcontextprovider");
    }

    return context;
}
