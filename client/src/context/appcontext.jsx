
import { createContext, useContext, useEffect, useState } from "react";
import api from "../API/api";
import toast from "react-hot-toast";

const appcontext = createContext(undefined);

export function AppContextProvider({ children }) {

    const navigate = useNavigate();

    // Auth States
    const [user, setuser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);

    // Auth Actions
    const checkSession = async () => {
        try {
            const { data } = await api.get("/api/auth/me");
            setuser(data.user);
        } catch (error) {
            setuser(null);
        } finally {
            setLoadingUser(false);
        }
    };

    useEffect(() => {
        checkSession();
    }, [checkSession]);

    const login = async (email, password) => {
        try {
            const { data } = await api.post("/api/auth/login", { email, password });
            setuser(data.user);
            toast.success("Welcom back!")
            navigate("/");
        } catch (error) {
            console.error("Login error:", error);
            const errorMessage = error.response?.data?.message || "Login failed. Please try again.";
            toast.error(errorMessage);
            throw new Error(errorMessage);
        }
    };
    const register = async (name, email, password) => {
        try {
            const { data } = await api.post("/api/auth/register", { name, email, password });
            setuser(data.user);
            toast.success("Account created successfully!")
            navigate("/");
        } catch (error) {
            console.error("Register error:", error);
            const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
            toast.error(errorMessage);
            throw new Error(errorMessage);
        }
    };

    return (
        <appcontext.Provider
            value={{
                user,
                loadingUser,
                login,
                register,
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
