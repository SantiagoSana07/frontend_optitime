import { useState } from "react";
import api from "@/api/axiosInstance";

export interface LoginPayload {
    email: string;
    password: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export function useAuth() {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    ////////////////////////////////////////////////////////////
    // 1. Login
    ////////////////////////////////////////////////////////////
    const login = async (payload: LoginPayload) => {
        try {
            setLoading(true);
            const res = await api.post("/login", payload);

            const receivedToken = res.data.token;
            const receivedUser = res.data.user;

            // Guardar token en localStorage
            localStorage.setItem("auth_token", receivedToken);

            setToken(receivedToken);
            setUser(receivedUser);
            setError(null);

            return res.data;
        } catch (err: any) {
            const msg =
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Error al iniciar sesión";

            setError(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 2. Logout
    ////////////////////////////////////////////////////////////
    const logout = () => {
        localStorage.removeItem("auth_token");
        setToken(null);
        setUser(null);
    };

    ////////////////////////////////////////////////////////////
    // 3. Cargar token almacenado (si existe)
    ////////////////////////////////////////////////////////////
    const loadSession = () => {
        const savedToken = localStorage.getItem("auth_token");
        if (savedToken) {
            setToken(savedToken);
        }
    };

    return {
        user,
        token,
        loading,
        error,
        login,
        logout,
        loadSession,
    };
}
