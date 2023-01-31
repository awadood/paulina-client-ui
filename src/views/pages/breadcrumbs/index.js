// ** React Imports
import Link from 'next/link'

// ** MUI Imports
import { default as MUIBreadcrumbs } from '@mui/material/Breadcrumbs'
import Typography from '@mui/material/Typography'

const Breadcrumbs = ({ title, links }) => {
    const renderLinks = () =>
        links.map((link, index) => (
            <Link underline='hover' color='inherit' href={link.href} key={`bc_l_${index}`}>
                {link.title}
            </Link>
        ))

    return (
        <MUIBreadcrumbs aria-label='breadcrumb' sx={{ mb: 3 }}>
            {renderLinks()}
            <Typography color='text.primary'>{title}</Typography>
        </MUIBreadcrumbs>
    )
}

export default Breadcrumbs
