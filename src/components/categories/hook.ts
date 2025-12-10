import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface Category {
  id?: number;
  name: string;
  user_id: number;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  ////////////////////////////////////////////////////////////
  // 1. Obtener todas las categorías
  ////////////////////////////////////////////////////////////
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/categories");
      setCategories(res.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener categorías");
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 2. Crear categoría
  ////////////////////////////////////////////////////////////
  const createCategory = async (category: Category) => {
    try {
      setLoading(true);
      const res = await api.post("/categories", category);
      setCategories((prev) => [...prev, res.data]);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear categoría");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 3. Obtener categoría por ID
  ////////////////////////////////////////////////////////////
  const getCategoryById = async (id: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/categories/${id}`);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener categoría");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 4. Actualizar categoría
  ////////////////////////////////////////////////////////////
  const updateCategory = async (id: number, category: Category) => {
    try {
      setLoading(true);
      const res = await api.put(`/categories/${id}`, category);

      // Actualiza la lista local
      setCategories((prev) =>
        prev.map((item) => (item.id === id ? res.data : item))
      );

      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al actualizar categoría");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 5. Eliminar categoría
  ////////////////////////////////////////////////////////////
  const deleteCategory = async (id: number) => {
    try {
      setLoading(true);
      await api.delete(`/categories/${id}`);

      // Eliminar localmente
      setCategories((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al eliminar categoría");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // Cargar categorías al usar el hook
  ////////////////////////////////////////////////////////////
  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    createCategory,
    getCategoryById,
    updateCategory,
    deleteCategory,
  };
}
