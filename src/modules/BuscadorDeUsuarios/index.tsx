import { Card, CardContent, Stack } from "@mui/material"
import Grid from "./components/Grid";
import Filter from "./components/Filter";
import { useState } from "react";

const BuscadorDeUsuarios = () => {
    const [busca, setBusca] = useState('');

    return (
        <Card>
            <CardContent sx={{ minHeight: 650 }}>
                <Stack spacing={2}>
                    <Filter handleSearch={setBusca}/>
                    <Grid busca={busca} />
                </Stack>
            </CardContent>
        </Card>
    )
}

export default BuscadorDeUsuarios