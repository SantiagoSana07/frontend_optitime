import Layout from "@/layouts/layout";
import { useDailyJournals } from "./hook";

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

import { Star } from "lucide-react";

///////////////////////////////////////////////////////////////
// COMPONENTE STAR-RATING REUTILIZABLE
///////////////////////////////////////////////////////////////
interface StarRatingProps {
  value: number;
  onChange?: (n: number) => void;
  readOnly?: boolean;
}

function StarRating({ value, onChange, readOnly }: StarRatingProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={22}
          className={
            n <= value ? "fill-yellow-400 text-yellow-400 cursor-pointer" : "text-gray-300 cursor-pointer"
          }
          onClick={() => !readOnly && onChange && onChange(n)}
        />
      ))}
    </div>
  );
}

///////////////////////////////////////////////////////////////
// COMPONENTE PRINCIPAL
///////////////////////////////////////////////////////////////
export function ConfigDailyJournals() {
  const {
    journals,
    loading,
    error,
    createDailyJournal,
    updateDailyJournal,
    deleteDailyJournal,
  } = useDailyJournals();

  // Crear diario
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState("");
  const [rating, setRating] = useState<number>(1);

  // Editar diario
  const [editValues, setEditValues] = useState({
    id: 0,
    date: "",
    entry: "",
    rating: 1,
  });

  ////////////////////////////////////////////////
  // Crear diario
  ////////////////////////////////////////////////
  const handleCreate = async () => {
    if (!entry.trim()) return;

    await createDailyJournal({
      user_id: 1,
      date,
      entry,
      rating,
    });

    setDate("");
    setEntry("");
    setRating(1);
  };

  ////////////////////////////////////////////////
  // Editar diario
  ////////////////////////////////////////////////
  const handleEdit = async () => {
    if (!editValues.id) return;

    await updateDailyJournal(editValues.id, {
      date: editValues.date,
      entry: editValues.entry,
      rating: editValues.rating,
    });
  };

  ////////////////////////////////////////////////
  // Eliminar diario
  ////////////////////////////////////////////////
  const handleDelete = async (id: number) => {
    await deleteDailyJournal(id);
  };


  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 space-y-8">

        {/* Título */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Gestión de Diarios
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Crear diario */}
        <Card>
          <CardHeader>
            <CardTitle>Crear nuevo diario</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">

            <Input
              placeholder="Fecha"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <Input
              placeholder="Entrada del diario"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
            />

            {/* Rating con estrellas */}
            <div>
              <p className="text-sm font-medium mb-1">Calificación</p>
              <StarRating value={rating} onChange={setRating} />
            </div>

            <Button onClick={handleCreate} disabled={loading}>
              Crear Diario
            </Button>
          </CardContent>
        </Card>

        {/* Error */}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {/* Tabla */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de diarios</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="text-center">Cargando...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Entrada</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {journals.map((j) => (
                    <TableRow key={j.id}>
                      <TableCell>{j.id}</TableCell>
                      <TableCell>{j.date}</TableCell>

                      <TableCell className="max-w-[200px] truncate">
                        {j.entry}
                      </TableCell>

                      {/* Mostrar rating como estrellas */}
                      <TableCell>
                        <StarRating value={j.rating} readOnly />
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
                                  id: j.id!,
                                  date: j.date,
                                  entry: j.entry,
                                  rating: j.rating,
                                })
                              }
                            >
                              Editar
                            </Button>
                          </DialogTrigger>

                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar diario</DialogTitle>
                            </DialogHeader>

                            <div className="grid gap-3">

                              <Input
                                type="date"
                                value={editValues.date}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    date: e.target.value,
                                  }))
                                }
                              />

                              <Input
                                value={editValues.entry}
                                onChange={(e) =>
                                  setEditValues((prev) => ({
                                    ...prev,
                                    entry: e.target.value,
                                  }))
                                }
                              />

                              {/* Rating editable */}
                              <div>
                                <p className="text-sm font-medium mb-1">Calificación</p>
                                <StarRating
                                  value={editValues.rating}
                                  onChange={(v) =>
                                    setEditValues((prev) => ({
                                      ...prev,
                                      rating: v,
                                    }))
                                  }
                                />
                              </div>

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
                          onClick={() => handleDelete(j.id!)}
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
