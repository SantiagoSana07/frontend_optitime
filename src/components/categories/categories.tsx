import Layout from "@/layouts/layout";
import { useCategories } from "./hook";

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


export function ConfigCategories() {
  const {
    categories,
    loading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useCategories();

  const [newName, setNewName] = useState("");
  const [editName, setEditName] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  ///////////////////////////////////////////////////////////////
  // Crear nueva categoría
  ///////////////////////////////////////////////////////////////
  const handleCreate = async () => {
    if (!newName.trim()) return;

    await createCategory({
      name: newName,
      user_id: 1, // Ajusta si usas token
    });

    setNewName("");
  };

  ///////////////////////////////////////////////////////////////
  // Editar categoría
  ///////////////////////////////////////////////////////////////
  const handleEdit = async () => {
    if (!editName.trim() || !selectedId) return;

    await updateCategory(selectedId, {
      name: editName,
      user_id: 1,
    });

    setSelectedId(null);
    setEditName("");
  };

  ///////////////////////////////////////////////////////////////
  // Eliminar categoría
  ///////////////////////////////////////////////////////////////
  const handleDelete = async (id: number) => {
    await deleteCategory(id);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-8 space-y-8">

        {/* Título */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Gestión de Categorías
            </CardTitle>
          </CardHeader>
        </Card>

        {/* FORM CREAR */}
        <Card>
          <CardHeader>
            <CardTitle>Añadir categoría</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Input
              placeholder="Nombre de la categoría"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <Button onClick={handleCreate} disabled={loading}>
              Crear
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
            <CardTitle>Lista de categorías</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center">Cargando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat.id}>
                      <TableCell>{cat.id}</TableCell>
                      <TableCell>{cat.name}</TableCell>

                      <TableCell className="flex justify-end gap-2">

                        {/* Editar */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedId(cat.id!);
                                setEditName(cat.name);
                              }}
                            >
                              Editar
                            </Button>
                          </DialogTrigger>

                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>
                                Editar categoría
                              </DialogTitle>
                            </DialogHeader>

                            <Input
                              value={editName}
                              onChange={(e) =>
                                setEditName(e.target.value)
                              }
                            />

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
                          onClick={() => handleDelete(cat.id!)}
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
