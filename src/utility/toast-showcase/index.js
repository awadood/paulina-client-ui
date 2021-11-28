import React from "react"
import { connect } from "react-redux"
import { toast } from "react-toastify"

import { removeToast } from "@store/toasts"
import SimpleToast from "./SimpleToast"
import { TOAST_SUCCESS, TOAST_ERROR, TOAST_WARNING } from "./toast-types"

const ToastShowcase = (props) => {
    return props.toasts.map((toastData) => {
        const simpleToast = <SimpleToast key={toastData.id} {...toastData} />

        if (toastData.type === TOAST_SUCCESS) {
            toast.success(simpleToast, { toastId: toastData.id, onClose: ({ id }) => props.removeToast(id) })
        } else if (toastData.type === TOAST_ERROR) {
            toast.error(simpleToast, { toastId: toastData.id, onClose: ({ id }) => props.removeToast(id) })
        } else if (toastData.type === TOAST_WARNING) {
            toast.warning(simpleToast, { toastId: toastData.id, onClose: ({ id }) => props.removeToast(id) })
        }
    })
}

const mapStateToProps = (state) => ({
    toasts: state.toasts
})

const mapDispatchToProps = (dispatch) => ({
    removeToast: (toastId) => dispatch(removeToast(toastId))
})

export default connect(mapStateToProps, mapDispatchToProps)(ToastShowcase)
