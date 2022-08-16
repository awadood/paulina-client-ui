import moment from "moment"
import { MODE_EDIT, MODE_NEW, MODE_SERVICE } from "./Appointment"

const events = [
    {
        appointment_id: 1,
        customer_id: 16,
        customer_name: "Era Hilpert",
        contact_number: "16182028125",
        conditions: "16182028125 In voluptatem expedita et laborum. Doloremque numquam autem totam facilis reiciendis.",
        service_id: 55,
        walked_in: true,
        employee_preferred: true,
        reserved_duration: 45,
        start_time: moment("01:45:00", "HH:mm:ss").toDate(),
        end_time: moment("02:30:00", "HH:mm:ss").toDate(),
        employee_id: 2,
        employee_name: "Feroza",
        canvas_mode: MODE_NEW
    },
    {
        appointment_id: 11,
        customer_id: 12,
        customer_name: "Golda Harris",
        contact_number: "15314420601",
        conditions: "15314420601 In voluptatem expedita et laborum. Doloremque numquam autem totam facilis reiciendis.",
        service_id: 45,
        walked_in: false,
        employee_preferred: false,
        reserved_duration: 45,
        start_time: moment("01:35:00", "HH:mm:ss").toDate(),
        end_time: moment("02:05:00", "HH:mm:ss").toDate(),
        employee_id: 3,
        employee_name: "Ghazna",
        canvas_mode: MODE_NEW
    },
    {
        appointment_id: 111,
        customer_id: 5,
        customer_name: "Prince Homenick",
        contact_number: "18488157534",
        conditions: "18488157534 In voluptatem expedita et laborum. Doloremque numquam autem totam facilis reiciendis.",
        service_id: 25,
        walked_in: false,
        employee_preferred: true,
        reserved_duration: 45,
        start_time: moment("01:55:00", "HH:mm:ss").toDate(),
        end_time: moment("02:40:00", "HH:mm:ss").toDate(),
        employee_id: 4,
        employee_name: "Hafsa",
        canvas_mode: MODE_NEW
    },
    {
        appointment_id: 1111,
        customer_id: 13,
        customer_name: "Tyrique Crist I",
        contact_number: "347711479",
        conditions: "In voluptatem expedita et laborum. Doloremque numquam autem totam facilis reiciendis.",
        service_id: 31,
        walked_in: true,
        employee_preferred: true,
        reserved_duration: 45,
        start_time: moment("00:55:00", "HH:mm:ss").toDate(),
        end_time: moment("01:40:00", "HH:mm:ss").toDate(),
        employee_id: 4,
        employee_name: "Hafsa",
        canvas_mode: MODE_NEW
    }
]
export default events
