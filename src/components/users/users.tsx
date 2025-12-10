import Layout from "@/layouts/layout";
import { useUsers } from "./hook";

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

///////////////////////////////////////////////////////////////
// COMPONENTE PRINCIPAL
///////////////////////////////////////////////////////////////
export function ConfigUsers() {
    const {
        users,
        loading,
        error,
        createUser,
        updateUser,
        deleteUser,
    } = useUsers();

    // Crear usuario
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Editar usuario
    const [editValues, setEditValues] = useState({
        id: 0,
        name: "",
        email: "",
    });

    ////////////////////////////////////////////////
    // Crear usuario
    ////////////////////////////////////////////////
    const handleCreate = async () => {
        if (!name.trim() || !email.trim() || !password.trim()) return;

        await createUser({ name, email, password });

        setName("");
        setEmail("");
        setPassword("");
    };

    ////////////////////////////////////////////////
    // Editar usuario
    ////////////////////////////////////////////////
    const handleEdit = async () => {
        if (!editValues.id) return;

        await updateUser(editValues.id, {
            name: editValues.name,
            email: editValues.email,
        });
    };

    ////////////////////////////////////////////////
    // Eliminar usuario
    ////////////////////////////////////////////////
    const handleDelete = async (id: number) => {
        await deleteUser(id);
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto py-8 space-y-8">

                {/* Título */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold">
                            Gestión de Usuarios
                        </CardTitle>
                    </CardHeader>
                </Card>

                {/* Crear usuario */}
                <Card>
                    <CardHeader>
                        <CardTitle>Crear nuevo usuario</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-3">

                        <Input
                            placeholder="Nombre"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <Input
                            placeholder="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <Input
                            placeholder="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Button onClick={handleCreate} disabled={loading}>
                            Crear Usuario
                        </Button>
                    </CardContent>
                </Card>

                {/* Error */}
                {error && <p className="text-red-500 text-center">{error}</p>}

                {/* Tabla de usuarios */}
                <Card>
                    <CardHeader>
                        <CardTitle>Lista de usuarios</CardTitle>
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
                                        <TableHead>Email</TableHead>
                                        <TableHead className="text-right">Acciones</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {users.map((u) => (
                                        <TableRow key={u.id}>
                                            <TableCell>{u.id}</TableCell>
                                            <TableCell>{u.name}</TableCell>
                                            <TableCell>{u.email}</TableCell>

                                            <TableCell className="flex justify-end gap-2">

                                                {/* Editar */}
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() =>
                                                                setEditValues({
                                                                    id: u.id!,
                                                                    name: u.name,
                                                                    email: u.email,
                                                                })
                                                            }
                                                        >
                                                            Editar
                                                        </Button>
                                                    </DialogTrigger>

                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Editar usuario</DialogTitle>
                                                        </DialogHeader>

                                                        <div className="grid gap-3">
                                                            <Input
                                                                value={editValues.name}
                                                                onChange={(e) =>
                                                                    setEditValues((prev) => ({
                                                                        ...prev,
                                                                        name: e.target.value,
                                                                    }))
                                                                }
                                                            />

                                                            <Input
                                                                value={editValues.email}
                                                                onChange={(e) =>
                                                                    setEditValues((prev) => ({
                                                                        ...prev,
                                                                        email: e.target.value,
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
                                                    onClick={() => handleDelete(u.id!)}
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
