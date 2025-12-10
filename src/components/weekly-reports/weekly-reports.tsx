import Layout from "@/layouts/layout";
import { useWeeklyReports } from "./hook";

import { useState } from "react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";


export function ConfigWeeklyReports() {
  const {
    reports,
    loading,
    error,
    createReport,
    updateReport,
    deleteReport,
  } = useWeeklyReports();

  ////////////////////////////////////////////////////////////
  // Estados para crear reporte
  ////////////////////////////////////////////////////////////
  const [weekStart, setWeekStart] = useState("");
  const [completionRate, setCompletionRate] = useState<number>(0);
  const [topFailureReason, setTopFailureReason] = useState("");
  const [recommendations, setRecommendations] = useState("");

  ////////////////////////////////////////////////////////////
  // Estados para editar
  ////////////////////////////////////////////////////////////
  const [editValues, setEditValues] = useState({
    id: 0,
    week_start: "",
    completion_rate: 0,
    top_failure_reason: "",
    recommendations: "",
  });

  ////////////////////////////////////////////////////////////
  // Crear reporte
  ////////////////////////////////////////////////////////////
  const handleCreate = async () => {
    if (!weekStart) return;

    await createReport({
      user_id: 1, // Ajustar según autenticación
      week_start: weekStart,
      completion_rate: completionRate,
      top_failure_reason: topFailureReason,
      recommendations: recommendations,
    });

    setWeekStart("");
    setCompletionRate(0);
    setTopFailureReason("");
    setRecommendations("");
  };

  ////////////////////////////////////////////////////////////
  // Editar reporte
  ////////////////////////////////////////////////////////////
  const handleEdit = async () => {
    if (!editValues.id) return;

    await updateReport(editValues.id, {
      week_start: editValues.week_start,
      completion_rate: editValues.completion_rate,
      top_failure_reason: editValues.top_failure_reason,
      recommendations: editValues.recommendations,
    });
  };

  ////////////////////////////////////////////////////////////
  // Eliminar reporte
  ////////////////////////////////////////////////////////////
  const handleDelete = async (id: number) => {
    await deleteReport(id);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 space-y-8">

        {/* Título */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Gestión de Reportes Semanales
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Crear reporte */}
        <Card>
          <CardHeader>
            <CardTitle>Crear nuevo reporte semanal</CardTitle>
          </CardHeader>

          <CardContent className="grid gap-3">

            <Input
              placeholder="Inicio de semana"
              type="date"
              value={weekStart}
              onChange={(e) => setWeekStart(e.target.value)}
            />

            <Input
              placeholder="Tasa de cumplimiento (0 - 1)"
              type="number"
              min={0}
              max={1}
              step={0.01}
              value={completionRate}
              onChange={(e) => setCompletionRate(Number(e.target.value))}
            />

            <Input
              placeholder="Razón principal de fallo"
              value={topFailureReason}
              onChange={(e) => setTopFailureReason(e.target.value)}
            />

            <Input
              placeholder="Recomendaciones"
              value={recommendations}
              onChange={(e) => setRecommendations(e.target.value)}
            />

            <Button onClick={handleCreate} disabled={loading}>
              Crear Reporte
            </Button>
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        {/* Tabla de reportes */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de reportes semanales</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="text-center">Cargando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Inicio Semana</TableHead>
                    <TableHead>Tasa</TableHead>
                    <TableHead>Fallo Principal</TableHead>
                    <TableHead>Recomendaciones</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {reports.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>{r.id}</TableCell>
                      <TableCell>{r.week_start}</TableCell>
                      <TableCell>{r.completion_rate}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {r.top_failure_reason}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {r.recommendations}
                      </TableCell>

                      <TableCell className="flex justify-end gap-2">

                        {/* Editar */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setEditValues({
                                  id: r.id!,
                                  week_start: r.week_start,
                                  completion_rate: r.completion_rate,
                                  top_failure_reason: r.top_failure_reason,
                                  recommendations: r.recommendations,
                                })
                              }
                            >
                              Editar
                            </Button>
                          </DialogTrigger>

                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar reporte</DialogTitle>
                            </DialogHeader>

                            <div className="grid gap-3">

                              <Input
                                type="date"
                                value={editValues.week_start}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    week_start: e.target.value,
                                  }))
                                }
                              />

                              <Input
                                type="number"
                                min={0}
                                max={1}
                                step={0.01}
                                value={editValues.completion_rate}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    completion_rate: Number(e.target.value),
                                  }))
                                }
                              />

                              <Input
                                value={editValues.top_failure_reason}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    top_failure_reason: e.target.value,
                                  }))
                                }
                              />

                              <Input
                                value={editValues.recommendations}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    recommendations: e.target.value,
                                  }))
                                }
                              />
                            </div>

                            <DialogFooter>
                              <Button onClick={handleEdit}>
                                Guardar cambios
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        {/* Eliminar */}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(r.id!)}
                        >
                          Eliminar
                        </Button>

                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
