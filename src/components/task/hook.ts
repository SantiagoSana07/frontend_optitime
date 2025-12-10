import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface Task {
  id?: number;
  title: string;
  description: string;
  status: "pending" | "completed" | string;
  due_date: string;
  category_id: number;
  user_id: number;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  ////////////////////////////////////////////////////////////
  // 1. Obtener todas las tareas
  ////////////////////////////////////////////////////////////
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener tareas");
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 2. Obtener tarea por ID
  ////////////////////////////////////////////////////////////
  const getTaskById = async (id: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/tasks/${id}`);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener la tarea");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 3. Crear nueva tarea
  ////////////////////////////////////////////////////////////
  const createTask = async (task: Task) => {
    try {
      setLoading(true);
      const res = await api.post("/tasks", task);

      setTasks((prev) => [...prev, res.data]);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear la tarea");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 4. Actualizar tarea
  ////////////////////////////////////////////////////////////
  const updateTask = async (id: number, task: Partial<Task>) => {
    try {
      setLoading(true);
      const res = await api.put(`/tasks/${id}`, task);

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? res.data : t))
      );

      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al actualizar la tarea");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 5. Eliminar tarea
  ////////////////////////////////////////////////////////////
  const deleteTask = async (id: number) => {
    try {
      setLoading(true);
      await api.delete(`/tasks/${id}`);

      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al eliminar la tarea");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // Cargar tareas al iniciar
  ////////////////////////////////////////////////////////////
  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
  };
}
