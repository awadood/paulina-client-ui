import React, { Fragment } from "react"

const SimpleToast = ({ title, message, icon, color, type, options }) => (
    <Fragment>
        <div className="toastify-header pb-0">
            <div className="title-wrapper">
                <h6 className="toast-title">{title}</h6>
            </div>
        </div>
    </Fragment>
)

export default SimpleToast
