import { Button, Stack, TextField } from "@mui/material"

interface IFilterProps {
    handleSearch: (value: string) => void
}

const Filter = ({ handleSearch }: IFilterProps) => {
    return (
        <Stack direction="row" spacing={2}>
            <TextField type="text" label="Buscar" variant="outlined" size="small" onChange={(e) => handleSearch(e.target.value)} />
        </Stack>
    )
}

export default Filter