import { useCallback, useEffect, useMemo, useState } from "react";
import type { IUsuario } from "../../Interfaces";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

interface IGridProps {
    busca: string
}

const Grid = ({ busca }: IGridProps) => {
    const [usuarios, setUsuarios] = useState<IUsuario[]>();

    const handleFetchUsuarios = useCallback(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsuarios(data))
    }, []);

    useEffect(() => {
        handleFetchUsuarios()
    }, []);

    const usuariosFiltrados = useMemo(() => {
    if (!busca.trim()) return usuarios;

    const termo = busca.toLowerCase();

    return usuarios?.filter((usuario) =>
      [
        usuario.name,
        usuario.email,
        usuario.phone,
        usuario.address?.street,
        usuario.company?.name,
      ]
        .filter(Boolean)
        .some((campo) => campo.toLowerCase().includes(termo))
    );
  }, [busca, usuarios]);

    return (
        <Table>
            <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell><strong>NOME</strong></TableCell>
                    <TableCell><strong>EMAIL</strong></TableCell>
                    <TableCell><strong>TELEFONE</strong></TableCell>
                    <TableCell><strong>ENDEREÇO</strong></TableCell>
                    <TableCell><strong>EMPRESA</strong></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {usuariosFiltrados?.map((usuario) => (
                    <TableRow key={usuario.id}>
                        <TableCell>{usuario.name}</TableCell>
                        <TableCell>{usuario.email}</TableCell>
                        <TableCell>{usuario.phone}</TableCell>
                        <TableCell>{usuario.address.street}</TableCell>
                        <TableCell>{usuario.company.name}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default Grid