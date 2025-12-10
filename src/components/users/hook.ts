import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface UserItem {
    id?: number;
    name: string;
    email: string;
    password?: string; // solo se envía al crear
}

export function useUsers() {
    const [users, setUsers] = useState<UserItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    ////////////////////////////////////////////////////////////
    // 1. Obtener todos los usuarios
    ////////////////////////////////////////////////////////////
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await api.get("/users");
            setUsers(res.data);
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al obtener usuarios");
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 2. Obtener usuario por ID
    ////////////////////////////////////////////////////////////
    const getUserById = async (id: number) => {
        try {
            setLoading(true);
            const res = await api.get(`/users/${id}`);
            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al obtener usuario");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 3. Crear usuario
    ////////////////////////////////////////////////////////////
    const createUser = async (user: UserItem) => {
        try {
            setLoading(true);
            const res = await api.post("/users", user);

            setUsers((prev) => [...prev, res.data]);
            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al crear usuario");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 4. Actualizar usuario
    ////////////////////////////////////////////////////////////
    const updateUser = async (id: number, user: Partial<UserItem>) => {
        try {
            setLoading(true);
            const res = await api.put(`/users/${id}`, user);

            setUsers((prev) =>
                prev.map((u) => (u.id === id ? res.data : u))
            );

            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al actualizar usuario");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 5. Eliminar usuario
    ////////////////////////////////////////////////////////////
    const deleteUser = async (id: number) => {
        try {
            setLoading(true);
            await api.delete(`/users/${id}`);

            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al eliminar usuario");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // Cargar usuarios al montar
    ////////////////////////////////////////////////////////////
    useEffect(() => {
        fetchUsers();
    }, []);

    return {
        users,
        loading,
        error,
        fetchUsers,
        getUserById,
        createUser,
        updateUser,
        deleteUser,
    };
}
