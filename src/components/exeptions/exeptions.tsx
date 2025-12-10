import Layout from "@/layouts/layout";
import { useExceptions } from "./hook";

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

export function ConfigExceptions() {
  const {
    exceptions,
    loading,
    error,
    createException,
    updateException,
    deleteException,
  } = useExceptions();

  // Estados para crear excepción
  const [taskId, setTaskId] = useState<number>(1);
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");

  // Estados para editar
  const [editValues, setEditValues] = useState({
    id: 0,
    task_id: 1,
    reason: "",
    description: "",
  });

  ////////////////////////////////////////////////
  // Crear excepción
  ////////////////////////////////////////////////
  const handleCreate = async () => {
    if (!reason.trim()) return;

    await createException({
      task_id: taskId,
      reason,
      description,
    });

    setTaskId(1);
    setReason("");
    setDescription("");
  };

  ////////////////////////////////////////////////
  // Editar excepción
  ////////////////////////////////////////////////
  const handleEdit = async () => {
    if (!editValues.id) return;

    await updateException(editValues.id, {
      task_id: editValues.task_id,
      reason: editValues.reason,
      description: editValues.description,
    });
  };

  ////////////////////////////////////////////////
  // Eliminar excepción
  ////////////////////////////////////////////////
  const handleDelete = async (id: number) => {
    await deleteException(id);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 space-y-8">

        {/* Título */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Gestión de Excepciones
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Crear */}
        <Card>
          <CardHeader>
            <CardTitle>Crear nueva excepción</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">

            <Input
              placeholder="ID de Tarea"
              type="number"
              value={taskId}
              onChange={(e) => setTaskId(Number(e.target.value))}
            />

            <Input
              placeholder="Razón"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <Input
              placeholder="Descripción"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Button onClick={handleCreate} disabled={loading}>
              Crear Excepción
            </Button>

          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        {/* Tabla */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de excepciones</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="text-center">Cargando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Task ID</TableHead>
                    <TableHead>Razón</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {exceptions.map((ex) => (
                    <TableRow key={ex.id}>
                      <TableCell>{ex.id}</TableCell>
                      <TableCell>{ex.task_id}</TableCell>
                      <TableCell>{ex.reason}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {ex.description}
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
                                  id: ex.id!,
                                  task_id: ex.task_id,
                                  reason: ex.reason,
                                  description: ex.description,
                                })
                              }
                            >
                              Editar
                            </Button>
                          </DialogTrigger>

                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar excepción</DialogTitle>
                            </DialogHeader>

                            <div className="grid gap-3">

                              <Input
                                type="number"
                                value={editValues.task_id}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    task_id: Number(e.target.value),
                                  }))
                                }
                              />

                              <Input
                                value={editValues.reason}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    reason: e.target.value,
                                  }))
                                }
                              />

                              <Input
                                value={editValues.description}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    description: e.target.value,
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
                          onClick={() => handleDelete(ex.id!)}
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
