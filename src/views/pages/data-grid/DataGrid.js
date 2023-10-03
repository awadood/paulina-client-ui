// ** MUI Imports
import { DataGrid } from '@mui/x-data-grid'

// ** Source Imports
import DataGridToolbar from './DataGridToolbar'

export const pageSizeOptions = [7, 10, 25, 50]

export const longTextSx = { display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }

const MuiDataGrid = props => {
    // ** States
    const { columns, rows, paginationModel, setPaginationModel, toolbar, pageSizes, rowHeight } = { ...props }

    return (
        <DataGrid
            autoHeight
            disableColumnMenu
            disableRowSelectionOnClick
            pageSizeOptions={pageSizes || pageSizeOptions}
            slots={{ toolbar: DataGridToolbar }}
            slotProps={{ toolbar }}
            columns={columns}
            rows={rows}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            {...(rowHeight && { rowHeight })}
        />
    )
}

export default MuiDataGrid
