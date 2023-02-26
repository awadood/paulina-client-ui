// ** React Imports
import { useRouter } from 'next/router'

// ** Source Import
import Preview from './Preview'

const BillPreview = () => {
    const router = useRouter()

    return router.isReady ? <Preview billId={+router.query.id} /> : null
}

export default BillPreview
