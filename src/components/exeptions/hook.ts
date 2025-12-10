import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface ExceptionItem {
    id?: number;
    task_id: number;
    reason: string;
    description: string;
}

export function useExceptions() {
    const [exceptions, setExceptions] = useState<ExceptionItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    ////////////////////////////////////////////////////////////
    // 1. Obtener todas las excepciones
    ////////////////////////////////////////////////////////////
    const fetchExceptions = async () => {
        try {
            setLoading(true);
            const res = await api.get("/exceptions");
            setExceptions(res.data);
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al obtener excepciones");
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 2. Obtener excepción por ID
    ////////////////////////////////////////////////////////////
    const getExceptionById = async (id: number) => {
        try {
            setLoading(true);
            const res = await api.get(`/exceptions/${id}`);
            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al obtener excepción");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 3. Crear excepción
    ////////////////////////////////////////////////////////////
    const createException = async (exception: ExceptionItem) => {
        try {
            setLoading(true);
            const res = await api.post("/exceptions", exception);

            setExceptions((prev) => [...prev, res.data]);
            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al crear excepción");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 4. Actualizar excepción
    ////////////////////////////////////////////////////////////
    const updateException = async (id: number, exception: Partial<ExceptionItem>) => {
        try {
            setLoading(true);
            const res = await api.put(`/exceptions/${id}`, exception);

            setExceptions((prev) =>
                prev.map((e) => (e.id === id ? res.data : e))
            );

            return res.data;
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al actualizar excepción");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // 5. Eliminar excepción
    ////////////////////////////////////////////////////////////
    const deleteException = async (id: number) => {
        try {
            setLoading(true);
            await api.delete(`/exceptions/${id}`);

            setExceptions((prev) => prev.filter((e) => e.id !== id));
        } catch (err: any) {
            setError(err.response?.data?.message || "Error al eliminar excepción");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    ////////////////////////////////////////////////////////////
    // Cargar excepciones al montar
    ////////////////////////////////////////////////////////////
    useEffect(() => {
        fetchExceptions();
    }, []);

    return {
        exceptions,
        loading,
        error,
        fetchExceptions,
        getExceptionById,
        createException,
        updateException,
        deleteException,
    };
}
