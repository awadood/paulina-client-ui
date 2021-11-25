import React, { Fragment } from "react"
import { bindActionCreators } from "redux"
import { connect } from "react-redux"
import { toast } from "react-toastify"

import { removeToast } from "@store/toasts"
import SimpleToast from "./SimpleToast"

const ToastShowcase = (props) => {
    return props.toasts.map((toastData) => {
        const simpleToast = <SimpleToast key={toastData.id} {...toastData} />

        if (toastData.type === "success") {
            toast.success(simpleToast, { toastId: toastData.id, onClose: ({ id }) => props.removeToast(id) })
        } else if (toastData.type === "error") {
            toast.error(simpleToast, { toastId: toastData.id, onClose: ({ id }) => props.removeToast(id) })
        } else if (toastData.type === "warning") {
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
