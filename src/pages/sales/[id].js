// ** React Imports
import { useRouter } from 'next/router'

// ** Source Import
import Preview from './Preview'
import BlankLayout from 'src/@core/layouts/BlankLayout'

const BillPreview = () => {
    const router = useRouter()

    return router.isReady ? <Preview billId={+router.query.id} /> : null
}

BillPreview.getLayout = page => <BlankLayout>{page}</BlankLayout>
BillPreview.setConfig = () => {
    return {
        mode: 'light'
    }
}

export default BillPreview
