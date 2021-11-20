import React, { useState } from "react"
import { X } from "react-feather"
import DeleteModal from "./DeleteModal"

export default function DeleteButton({ row, deleteSchedule }) {
    const [deleteModal, setDeleteModal] = useState(false)

    return (
        <a
            id={`sbh_cancel_${row.id}`}
            onClick={(e) => {
                e.preventDefault()
                setDeleteModal(true)
            }}
        >
            <X size={17} className="ml-1" />
            <DeleteModal {...{ deleteModal, setDeleteModal, row, deleteSchedule }} />
        </a>
    )
}
