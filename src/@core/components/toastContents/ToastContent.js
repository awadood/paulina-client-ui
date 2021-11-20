import React, { Fragment } from "react"
import Avatar from "@components/avatar"
import { Coffee } from "react-feather"

const ToastContent = ({ message, color, title }) => (
    <Fragment>
        <div className="toastify-header">
            <div className="title-wrapper">
                <Avatar size="sm" color={color} icon={<Coffee size={12} />} />
                <h6 className="toast-title font-weight-bold">{title}</h6>
            </div>
        </div>
        <div className="toastify-body">
            <span>{message}</span>
        </div>
    </Fragment>
)

export default ToastContent
