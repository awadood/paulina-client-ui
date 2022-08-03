// ** React Import
import { useEffect } from "react"
import { connect } from "react-redux"
import toast from "react-hot-toast"

// ** Source Import
import { removeToast } from "@store/toasts"

const ToastShowcase = (props) => {
    useEffect(() => {
        props.toasts.map((toastData) => {
            if (toastData.type === "error") {
                toast.error(toastData.message)
            } else {
                toast.success(toastData.message)
            }
            props.removeToast(toastData.id)
        })
    })
}

const mapStateToProps = (state) => ({
    toasts: state.toasts
})

const mapDispatchToProps = (dispatch) => ({
    removeToast: (toastId) => dispatch(removeToast(toastId))
})

export default connect(mapStateToProps, mapDispatchToProps)(ToastShowcase)

export const TOAST_SUCCESS = "success"
export const TOAST_ERROR = "error"
export const TOAST_WARNING = "warning"
