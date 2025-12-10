import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface DailyJournal {
  id?: number;
  user_id: number;
  date: string;
  entry: string;
  rating: number;
}

export function useDailyJournals() {
  const [journals, setJournals] = useState<DailyJournal[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  ////////////////////////////////////////////////////////////
  // 1. Obtener todos los diarios
  ////////////////////////////////////////////////////////////
  const fetchDailyJournals = async () => {
    try {
      setLoading(true);
      const res = await api.get("/daily-journals");
      setJournals(res.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener diarios");
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 2. Obtener diario por ID
  ////////////////////////////////////////////////////////////
  const getDailyJournalById = async (id: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/daily-journals/${id}`);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener el diario");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 3. Crear un nuevo diario
  ////////////////////////////////////////////////////////////
  const createDailyJournal = async (journal: DailyJournal) => {
    try {
      setLoading(true);
      const res = await api.post("/daily-journals", journal);

      setJournals((prev) => [...prev, res.data]);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear el diario");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 4. Actualizar un diario
  ////////////////////////////////////////////////////////////
  const updateDailyJournal = async (id: number, journal: Partial<DailyJournal>) => {
    try {
      setLoading(true);
      const res = await api.put(`/daily-journals/${id}`, journal);

      setJournals((prev) =>
        prev.map((j) => (j.id === id ? res.data : j))
      );

      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al actualizar el diario");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 5. Eliminar un diario
  ////////////////////////////////////////////////////////////
  const deleteDailyJournal = async (id: number) => {
    try {
      setLoading(true);
      await api.delete(`/daily-journals/${id}`);

      setJournals((prev) => prev.filter((j) => j.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al eliminar el diario");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // Cargar diarios al iniciar
  ////////////////////////////////////////////////////////////
  useEffect(() => {
    fetchDailyJournals();
  }, []);

  return {
    journals,
    loading,
    error,

    fetchDailyJournals,
    getDailyJournalById,
    createDailyJournal,
    updateDailyJournal,
    deleteDailyJournal,
  };
}
