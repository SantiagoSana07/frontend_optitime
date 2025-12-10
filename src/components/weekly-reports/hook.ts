import { useState, useEffect } from "react";
import api from "@/api/axiosInstance";

export interface WeeklyReport {
  id?: number;
  user_id: number;
  week_start: string;
  completion_rate: number;
  top_failure_reason: string;
  recommendations: string;
}

export function useWeeklyReports() {
  const [reports, setReports] = useState<WeeklyReport[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  ////////////////////////////////////////////////////////////
  // 1. Obtener todos los reportes semanales
  ////////////////////////////////////////////////////////////
  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await api.get("/weekly-reports");
      setReports(res.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener reportes");
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 2. Obtener reporte semanal por ID
  ////////////////////////////////////////////////////////////
  const getReportById = async (id: number) => {
    try {
      setLoading(true);
      const res = await api.get(`/weekly-reports/${id}`);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al obtener reporte");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 3. Crear reporte semanal
  ////////////////////////////////////////////////////////////
  const createReport = async (report: WeeklyReport) => {
    try {
      setLoading(true);
      const res = await api.post("/weekly-reports", report);

      setReports((prev) => [...prev, res.data]);
      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear reporte");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 4. Actualizar reporte semanal
  ////////////////////////////////////////////////////////////
  const updateReport = async (id: number, report: Partial<WeeklyReport>) => {
    try {
      setLoading(true);
      const res = await api.put(`/weekly-reports/${id}`, report);

      setReports((prev) =>
        prev.map((r) => (r.id === id ? res.data : r))
      );

      return res.data;
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al actualizar reporte");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // 5. Eliminar reporte semanal
  ////////////////////////////////////////////////////////////
  const deleteReport = async (id: number) => {
    try {
      setLoading(true);
      await api.delete(`/weekly-reports/${id}`);

      setReports((prev) => prev.filter((r) => r.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al eliminar reporte");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  ////////////////////////////////////////////////////////////
  // Cargar reportes al iniciar
  ////////////////////////////////////////////////////////////
  useEffect(() => {
    fetchReports();
  }, []);

  return {
    reports,
    loading,
    error,
    fetchReports,
    getReportById,
    createReport,
    updateReport,
    deleteReport,
  };
}
