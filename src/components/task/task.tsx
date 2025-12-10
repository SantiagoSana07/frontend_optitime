import Layout from "@/layouts/layout";
import { useTasks } from "./hook";
import { useCategories, type Category } from "../categories/hook";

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

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

export function ConfigTasks() {
  const {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const { categories } = useCategories();

  // States crear tarea
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState<number>(1);
  const [dueDate, setDueDate] = useState("");

  // State editar
  const [editValues, setEditValues] = useState({
    id: 0,
    title: "",
    description: "",
    status: "",
    due_date: "",
    category_id: 1,
  });

  ////////////////////////////////////////////////
  // Crear tarea
  ////////////////////////////////////////////////
  const handleCreate = async () => {
    if (!title.trim()) return;

    await createTask({
      title,
      description,
      status: "pendiente",
      due_date: dueDate,
      category_id: categoryId,
      user_id: 1,
    });

    setTitle("");
    setDescription("");
    setDueDate("");
  };

  ////////////////////////////////////////////////
  // Editar tarea
  ////////////////////////////////////////////////
  const handleEdit = async () => {
    if (!editValues.id) return;

    await updateTask(editValues.id, {
      ...editValues,
      user_id: 1,
    });
  };

  ////////////////////////////////////////////////
  // Eliminar
  ////////////////////////////////////////////////
  const handleDelete = async (id: number) => {
    await deleteTask(id);
  };

  ////////////////////////////////////////////////
  // Util función: Obtener nombre de categoría
  ////////////////////////////////////////////////
  const getCategoryName = (id: number) => {
    return categories.find((c) => c.id === id)?.name || "Sin categoría";
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 space-y-8">

        {/* Título */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Gestión de Tareas</CardTitle>
          </CardHeader>
        </Card>

        {/* Crear tarea */}
        <Card>
          <CardHeader>
            <CardTitle>Crear nueva tarea</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <Input
              placeholder="Título"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <Input
              placeholder="Descripción"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* SELECT CATEGORÍA */}
            <Select onValueChange={(value) => setCategoryId(Number(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar categoría" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((c: Category) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <Button onClick={handleCreate} disabled={loading}>
              Crear Tarea
            </Button>
          </CardContent>
        </Card>

        {error && <p className="text-red-500 text-center">{error}</p>}

        {/* Tabla */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de tareas</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="text-center">Cargando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Título</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Fecha límite</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {tasks.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell>{t.id}</TableCell>
                      <TableCell>{t.title}</TableCell>
                      <TableCell>{t.status}</TableCell>
                      <TableCell>{t.due_date}</TableCell>

                      {/* Nombre de categoría */}
                      <TableCell>{getCategoryName(t.category_id)}</TableCell>

                      <TableCell className="flex justify-end gap-2">

                        {/* EDITAR */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setEditValues({
                                  id: t.id!,
                                  title: t.title,
                                  description: t.description,
                                  status: t.status,
                                  due_date: t.due_date,
                                  category_id: t.category_id,
                                })
                              }
                            >
                              Editar
                            </Button>
                          </DialogTrigger>

                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar tarea</DialogTitle>
                            </DialogHeader>

                            <div className="grid gap-3">

                              <Input
                                value={editValues.title}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    title: e.target.value,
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

                              {/* SELECT ESTADO */}
                              <Select
                                value={editValues.status}
                                onValueChange={(value) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    status: value,
                                  }))
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecciona estado" />
                                </SelectTrigger>

                                <SelectContent>
                                  <SelectItem value="pendiente">Pendiente</SelectItem>
                                  <SelectItem value="completada">Completada</SelectItem>
                                </SelectContent>
                              </Select>

                              <Input
                                type="date"
                                value={editValues.due_date}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    due_date: e.target.value,
                                  }))
                                }
                              />

                              {/* SELECT CATEGORÍA (EDITAR) */}
                              <Select
                                value={String(editValues.category_id)}
                                onValueChange={(value) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    category_id: Number(value),
                                  }))
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>

                                <SelectContent>
                                  {categories.map((c: Category) => (
                                    <SelectItem key={c.id} value={String(c.id)}>
                                      {c.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <DialogFooter>
                              <Button onClick={handleEdit}>Guardar cambios</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        {/* ELIMINAR */}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(t.id!)}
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
